-- Reserva uma entrega pendente de forma atomica, inclusive em reentregas do webhook.
create function public.claim_sereja_delivery_email(p_sale_id text)
returns text
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_email text;
begin
  update public.sereja_delivery_emails d
  set status = 'sending',
      attempt_count = d.attempt_count + 1,
      last_attempt_at = now()
  from public.sereja_sales s
  where d.sale_id = p_sale_id
    and s.sale_id = d.sale_id
    and s.status = 'paid'
    and s.revoked_at is null
    and s.buyer_email is not null
    and (
      d.status in ('pending', 'failed')
      or (d.status = 'sending' and d.last_attempt_at < now() - interval '5 minutes')
    )
  returning s.buyer_email into v_email;

  return v_email;
end;
$$;

create function public.finish_sereja_delivery_email(
  p_sale_id text,
  p_succeeded boolean
)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  update public.sereja_delivery_emails d
  set status = case when p_succeeded then 'sent' else 'failed' end,
      sent_at = case when p_succeeded then now() else d.sent_at end
  where d.sale_id = p_sale_id and d.status = 'sending';
end;
$$;

-- O estorno pode chegar enquanto o envio esta em andamento.
-- A mensagem eventualmente enviada nao concede acesso sem uma venda ativa.
create function public.cancel_sereja_sending_email(p_sale_id text)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  update public.sereja_delivery_emails d
  set status = 'canceled'
  where d.sale_id = p_sale_id and d.status = 'sending';
end;
$$;

revoke all on function public.claim_sereja_delivery_email(text) from public, anon, authenticated;
revoke all on function public.finish_sereja_delivery_email(text, boolean) from public, anon, authenticated;
revoke all on function public.cancel_sereja_sending_email(text) from public, anon, authenticated;

grant execute on function public.claim_sereja_delivery_email(text) to service_role;
grant execute on function public.finish_sereja_delivery_email(text, boolean) to service_role;
grant execute on function public.cancel_sereja_sending_email(text) to service_role;
