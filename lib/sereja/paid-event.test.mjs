import assert from "node:assert/strict";
import test from "node:test";
import { parseSerejaPaidEvent, parseSerejaRevokedEvent } from "./paid-event.ts";

function paidEvent() {
  return {
    id: "evt_1",
    type: "sale.paid",
    event: "sale.paid",
    created_at: "2026-05-24T12:00:00.000Z",
    livemode: true,
    sale_id: "sale_1",
    product_id: "prod_1",
    customer: { email: "Cliente@Exemplo.com" },
    payment: { method: "pix", status: "paid", amount: 97 },
    external_ref: "pedido_1",
    data: {
      sale: {
        id: "sale_1",
        status: "paid",
        payment_method: "pix",
        amount: 97,
        currency: "BRL",
        product_id: "prod_1",
        external_ref: "pedido_1",
        buyer: { email: "cliente@exemplo.com", name: "Cliente" },
      },
    },
  };
}

test("extrai os identificadores e normaliza o email do comprador", () => {
  assert.deepEqual(parseSerejaPaidEvent(paidEvent()), {
    eventId: "evt_1",
    saleId: "sale_1",
    productId: "prod_1",
    buyerEmail: "cliente@exemplo.com",
    buyerName: "Cliente",
    externalRef: "pedido_1",
    amount: 97,
    currency: "BRL",
    occurredAt: "2026-05-24T12:00:00.000Z",
    livemode: true,
  });
});

test("aceita a venda com status pago enviada pela Sereja", () => {
  const payload = paidEvent();
  payload.data.sale.status = "pago";
  payload.data.sale.amount = 0.01;
  payload.payment.amount = 0.01;
  payload.data.sale.external_ref = null;
  payload.external_ref = null;

  const sale = parseSerejaPaidEvent(payload);
  assert.equal(sale.saleId, "sale_1");
  assert.equal(sale.externalRef, null);
});

test("recusa uma venda ainda pendente", () => {
  const payload = paidEvent();
  payload.data.sale.status = "pendente";

  assert.throws(() => parseSerejaPaidEvent(payload), /pagamento confirmado/);
});

test("recusa evento sem pagamento confirmado", () => {
  const payload = paidEvent();
  payload.payment.status = "pending";
  assert.throws(() => parseSerejaPaidEvent(payload), /pagamento confirmado/);
});

test("recusa IDs e emails inconsistentes entre as cópias do payload", () => {
  const wrongSale = paidEvent();
  wrongSale.sale_id = "sale_2";
  assert.throws(() => parseSerejaPaidEvent(wrongSale), /sale_id/);

  const wrongEmail = paidEvent();
  wrongEmail.customer.email = "outro@exemplo.com";
  assert.throws(() => parseSerejaPaidEvent(wrongEmail), /Email do comprador inconsistente/);
});

test("recusa ausência do email do comprador", () => {
  const payload = paidEvent();
  delete payload.data.sale.buyer.email;
  assert.throws(() => parseSerejaPaidEvent(payload), /data.sale.buyer.email/);
});

test("identifica estorno mesmo quando o evento não traz pagamento nem email", () => {
  const payload = paidEvent();
  payload.type = "sale.refunded";
  payload.event = "sale.refunded";
  payload.data.sale.status = "refunded";
  delete payload.payment;
  delete payload.customer;
  delete payload.data.sale.buyer.email;

  assert.deepEqual(parseSerejaRevokedEvent(payload), {
    eventId: "evt_1",
    eventType: "sale.refunded",
    saleId: "sale_1",
    productId: "prod_1",
    buyerEmail: null,
    buyerName: "Cliente",
    externalRef: "pedido_1",
    occurredAt: "2026-05-24T12:00:00.000Z",
    livemode: true,
  });
});

test("recusa outros tipos de evento como revogação", () => {
  assert.throws(() => parseSerejaRevokedEvent(paidEvent()), /não revoga/);
});

test("aceita chargeback pelo ID da venda mesmo se o email externo mudou", () => {
  const payload = paidEvent();
  payload.type = "sale.chargeback";
  payload.event = "sale.chargeback";
  payload.customer.email = "outro@exemplo.com";

  const sale = parseSerejaRevokedEvent(payload);
  assert.equal(sale.eventType, "sale.chargeback");
  assert.equal(sale.saleId, "sale_1");
});
