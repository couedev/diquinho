import assert from "node:assert/strict";
import test from "node:test";
import { appendCampaignParams, campaignParamsFromSearch } from "./utmify.ts";

test("guarda as UTMs da entrada sem carregar parâmetros da oferta", () => {
  const campaign = campaignParamsFromSearch("?utm_source=instagram&utm_campaign=mei_2027&utm_content=video_a&p=oferta10");
  assert.equal(campaign, "utm_source=instagram&utm_campaign=mei_2027&utm_content=video_a");
});

test("envia UTMs ao checkout sem trocar o preço selecionado", () => {
  const href = appendCampaignParams(
    "https://pay.sereja.com.br/checkout/0HzN4Pzy?p=oferta27&utm_source=antiga",
    "utm_source=instagram&utm_campaign=mei_2027",
  );
  const checkout = new URL(href);

  assert.equal(checkout.searchParams.get("p"), "oferta27");
  assert.deepEqual(checkout.searchParams.getAll("utm_source"), ["instagram"]);
  assert.equal(checkout.searchParams.get("utm_campaign"), "mei_2027");
});

test("mantém o checkout original quando não há UTMs", () => {
  const href = "https://pay.sereja.com.br/checkout/0HzN4Pzy?p=oferta37";
  assert.equal(appendCampaignParams(href, ""), href);
});
