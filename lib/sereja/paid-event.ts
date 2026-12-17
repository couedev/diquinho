export type SerejaPaidSale = {
  eventId: string;
  saleId: string;
  productId: string;
  buyerEmail: string;
  buyerName: string | null;
  externalRef: string | null;
  amount: number;
  currency: string;
  occurredAt: string;
  livemode: boolean;
};

export type SerejaRevokedSale = Omit<SerejaPaidSale, "amount" | "currency" | "buyerEmail"> & {
  eventType: "sale.refunded" | "sale.chargeback";
  buyerEmail: string | null;
};

function asObject(value: unknown, field: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error(`Campo inválido: ${field}`);
  }

  return value as Record<string, unknown>;
}

function requiredString(value: unknown, field: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Campo inválido: ${field}`);
  }

  return value.trim();
}

function optionalString(value: unknown, field: string): string | null {
  if (value == null) return null;
  return requiredString(value, field);
}

function matchingOptionalString(
  value: unknown,
  expected: string,
  field: string,
): void {
  const actual = optionalString(value, field);
  if (actual !== null && actual !== expected) {
    throw new Error(`Campo inconsistente: ${field}`);
  }
}

export function parseSerejaPaidEvent(payload: unknown): SerejaPaidSale {
  const event = asObject(payload, "payload");
  if (event.type !== "sale.paid") {
    throw new Error("Evento não é sale.paid");
  }
  matchingOptionalString(event.event, "sale.paid", "event");

  const data = asObject(event.data, "data");
  const sale = asObject(data.sale, "data.sale");
  const buyer = asObject(sale.buyer, "data.sale.buyer");
  const payment = asObject(event.payment, "payment");

  const saleId = requiredString(sale.id, "data.sale.id");
  const productId = requiredString(sale.product_id, "data.sale.product_id");
  const buyerEmail = requiredString(buyer.email, "data.sale.buyer.email").toLowerCase();
  const externalRef = optionalString(sale.external_ref, "data.sale.external_ref");
  const occurredAt = requiredString(event.created_at, "created_at");

  // A Sereja usa "pago" na venda e "paid" no bloco de pagamento.
  if ((sale.status !== "paid" && sale.status !== "pago") || payment.status !== "paid") {
    throw new Error("Venda sem pagamento confirmado");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail)) {
    throw new Error("Email do comprador inválido");
  }
  if (Number.isNaN(Date.parse(occurredAt))) {
    throw new Error("Data do evento inválida");
  }
  if (typeof event.livemode !== "boolean") {
    throw new Error("Campo inválido: livemode");
  }
  if (typeof sale.amount !== "number" || !Number.isFinite(sale.amount) || sale.amount < 0) {
    throw new Error("Valor da venda inválido");
  }

  matchingOptionalString(event.sale_id, saleId, "sale_id");
  matchingOptionalString(event.product_id, productId, "product_id");
  matchingOptionalString(event.external_ref, externalRef ?? "", "external_ref");

  if (payment.method != null && sale.payment_method !== payment.method) {
    throw new Error("Método de pagamento inconsistente");
  }
  if (payment.amount != null && sale.amount !== payment.amount) {
    throw new Error("Valor da venda inconsistente");
  }

  const customer = event.customer == null ? null : asObject(event.customer, "customer");
  if (customer?.email != null) {
    const customerEmail = requiredString(customer.email, "customer.email").toLowerCase();
    if (customerEmail !== buyerEmail) {
      throw new Error("Email do comprador inconsistente");
    }
  }

  return {
    eventId: requiredString(event.id, "id"),
    saleId,
    productId,
    buyerEmail,
    buyerName: optionalString(buyer.name, "data.sale.buyer.name"),
    externalRef,
    amount: sale.amount,
    currency: requiredString(sale.currency, "data.sale.currency"),
    occurredAt,
    livemode: event.livemode,
  };
}

export function parseSerejaRevokedEvent(payload: unknown): SerejaRevokedSale {
  const event = asObject(payload, "payload");
  if (event.type !== "sale.refunded" && event.type !== "sale.chargeback") {
    throw new Error("Evento não revoga uma venda");
  }
  matchingOptionalString(event.event, event.type, "event");

  const data = asObject(event.data, "data");
  const sale = asObject(data.sale, "data.sale");
  const buyer = sale.buyer == null ? null : asObject(sale.buyer, "data.sale.buyer");
  const saleId = requiredString(sale.id, "data.sale.id");
  const productId = requiredString(sale.product_id, "data.sale.product_id");
  const buyerEmail = optionalString(buyer?.email, "data.sale.buyer.email")?.toLowerCase() ?? null;
  const externalRef = optionalString(sale.external_ref, "data.sale.external_ref");
  const occurredAt = requiredString(event.created_at, "created_at");

  if (buyerEmail !== null && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail)) {
    throw new Error("Email do comprador inválido");
  }
  if (Number.isNaN(Date.parse(occurredAt))) {
    throw new Error("Data do evento inválida");
  }
  if (typeof event.livemode !== "boolean") {
    throw new Error("Campo inválido: livemode");
  }

  matchingOptionalString(event.sale_id, saleId, "sale_id");
  matchingOptionalString(event.product_id, productId, "product_id");
  matchingOptionalString(event.external_ref, externalRef ?? "", "external_ref");

  return {
    eventId: requiredString(event.id, "id"),
    eventType: event.type,
    saleId,
    productId,
    buyerEmail,
    buyerName: optionalString(buyer?.name, "data.sale.buyer.name"),
    externalRef,
    occurredAt,
    livemode: event.livemode,
  };
}
