-- A compra paga é a origem do acesso vitalício. Estorno e chargeback revogam
-- a compra correspondente, sem afetar outra compra do mesmo cliente.
create table public.sereja_sales (
  sale_id text primary key,
  livemode boolean not null,
  product_id text not null,
  buyer_email text,
  buyer_name text,
  external_ref text,
  status text not null check (status in ('paid', 'refunded', 'chargeback', 'canceled')),
  paid_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint sereja_sales_normalized_email check (
    buyer_email is null or buyer_email = lower(btrim(buyer_email))
  ),
  constraint sereja_paid_sale_has_buyer check (status <> 'paid' or buyer_email is not null)
);

create index sereja_sales_active_buyer_idx
  on public.sereja_sales (buyer_email, product_id, livemode)
  where status = 'paid' and revoked_at is null;

-- O ID do evento permite descartar reentregas do mesmo webhook.
create table public.sereja_webhook_events (
  event_id text primary key,
  delivery_id text not null unique,
  sale_id text not null,
  livemode boolean not null,
  event_type text not null,
  received_at timestamptz not null default now(),
  processed_at timestamptz
);

-- A entrega do email fica registrada separadamente da liberação do acesso.
create table public.sereja_delivery_emails (
  sale_id text primary key references public.sereja_sales (sale_id),
  status text not null default 'pending'
    check (status in ('pending', 'sending', 'sent', 'failed', 'canceled')),
  attempt_count integer not null default 0 check (attempt_count >= 0),
  last_attempt_at timestamptz,
  sent_at timestamptz,
  brevo_message_id text
);

-- Os dados de compra só serão acessados por código servidor autenticado.
alter table public.sereja_sales enable row level security;
alter table public.sereja_webhook_events enable row level security;
alter table public.sereja_delivery_emails enable row level security;

revoke all on public.sereja_sales from anon, authenticated;
revoke all on public.sereja_webhook_events from anon, authenticated;
revoke all on public.sereja_delivery_emails from anon, authenticated;

grant select, insert, update, delete on public.sereja_sales to service_role;
grant select, insert, update, delete on public.sereja_webhook_events to service_role;
grant select, insert, update, delete on public.sereja_delivery_emails to service_role;

-- Um RPC mantém o registro do evento, o estado da venda e a fila de email na
-- mesma transação. O lock por venda impede que eventos simultâneos reativem
-- uma compra já estornada.
create function public.record_sereja_sale_event(
  p_event_id text,
  p_delivery_id text,
  p_event_type text,
  p_sale_id text,
  p_livemode boolean,
  p_product_id text,
  p_buyer_email text,
  p_buyer_name text,
  p_external_ref text,
  p_occurred_at timestamptz
)
returns text
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_sale public.sereja_sales%rowtype;
begin
  if p_event_type not in ('sale.paid', 'sale.refunded', 'sale.chargeback') then
    raise exception 'Unsupported Sereja event type';
  end if;
  if p_event_type = 'sale.paid' and p_buyer_email is null then
    raise exception 'Paid sale requires buyer email';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_sale_id, 0));

  insert into public.sereja_webhook_events (
    event_id, delivery_id, sale_id, livemode, event_type
  ) values (
    p_event_id, p_delivery_id, p_sale_id, p_livemode, p_event_type
  ) on conflict (event_id) do nothing;

  if not found then
    return 'duplicate';
  end if;

  select * into v_sale
  from public.sereja_sales
  where sale_id = p_sale_id
  for update;

  if v_sale.sale_id is not null and (
    v_sale.product_id <> p_product_id
    or v_sale.livemode <> p_livemode
    or (p_event_type = 'sale.paid' and p_buyer_email is not null
      and v_sale.buyer_email is not null
      and v_sale.buyer_email <> p_buyer_email)
  ) then
    raise exception 'Inconsistent Sereja sale';
  end if;

  if p_event_type = 'sale.paid' then
    if v_sale.sale_id is null then
      insert into public.sereja_sales (
        sale_id, livemode, product_id, buyer_email, buyer_name,
        external_ref, status, paid_at
      ) values (
        p_sale_id, p_livemode, p_product_id, p_buyer_email, p_buyer_name,
        p_external_ref, 'paid', p_occurred_at
      );
    elsif v_sale.status <> 'paid' then
      -- Uma revogação recebida antes do pagamento continua valendo.
      update public.sereja_sales
      set buyer_email = coalesce(buyer_email, p_buyer_email),
          buyer_name = coalesce(buyer_name, p_buyer_name),
          external_ref = coalesce(external_ref, p_external_ref),
          paid_at = coalesce(paid_at, p_occurred_at),
          updated_at = now()
      where sale_id = p_sale_id;
    end if;

    if v_sale.sale_id is null or v_sale.status = 'paid' then
      insert into public.sereja_delivery_emails (sale_id)
      values (p_sale_id)
      on conflict (sale_id) do nothing;
    end if;
  else
    if v_sale.sale_id is null then
      insert into public.sereja_sales (
        sale_id, livemode, product_id, buyer_email, buyer_name,
        external_ref, status, revoked_at
      ) values (
        p_sale_id, p_livemode, p_product_id, p_buyer_email, p_buyer_name,
        p_external_ref, replace(p_event_type, 'sale.', ''), p_occurred_at
      );
    else
      update public.sereja_sales
      set status = replace(p_event_type, 'sale.', ''),
          buyer_email = coalesce(buyer_email, p_buyer_email),
          buyer_name = coalesce(buyer_name, p_buyer_name),
          external_ref = coalesce(external_ref, p_external_ref),
          revoked_at = coalesce(revoked_at, p_occurred_at),
          updated_at = now()
      where sale_id = p_sale_id;
    end if;

    update public.sereja_delivery_emails
    set status = 'canceled'
    where sale_id = p_sale_id and status in ('pending', 'failed');
  end if;

  update public.sereja_webhook_events
  set processed_at = now()
  where event_id = p_event_id;

  return 'recorded';
end;
$$;

revoke all on function public.record_sereja_sale_event(
  text, text, text, text, boolean, text, text, text, text, timestamptz
) from public, anon, authenticated;

grant execute on function public.record_sereja_sale_event(
  text, text, text, text, boolean, text, text, text, text, timestamptz
) to service_role;
