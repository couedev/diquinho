import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { verifySerejaSignature } from "./signature.ts";

test("confere a assinatura contra o corpo original", () => {
  const body = '{"type":"sale.paid","buyer":"José"}';
  const secret = "segredo-de-teste";
  const signature = createHmac("sha256", secret).update(body).digest("hex");

  assert.equal(verifySerejaSignature(body, signature, secret), true);
  assert.equal(verifySerejaSignature(body + " ", signature, secret), false);
  assert.equal(verifySerejaSignature(body, "assinatura-invalida", secret), false);
  assert.equal(verifySerejaSignature(body, null, secret), false);
});
