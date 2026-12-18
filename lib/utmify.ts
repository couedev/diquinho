export const UTMIFY_STORAGE_KEY = "diquinho:campaign-params:v1";

function isUtmParameter(name: string) {
  return /^utm_[a-z0-9_]+$/i.test(name);
}

export function campaignParamsFromSearch(search: string) {
  const campaign = new URLSearchParams();

  for (const [name, value] of new URLSearchParams(search)) {
    if (isUtmParameter(name) && value) campaign.set(name.toLowerCase(), value);
  }

  return campaign.toString();
}

export function appendCampaignParams(checkoutHref: string, campaignSearch: string) {
  const checkout = new URL(checkoutHref);

  for (const [name, value] of new URLSearchParams(campaignSearch)) {
    if (isUtmParameter(name) && value) checkout.searchParams.set(name.toLowerCase(), value);
  }

  return checkout.toString();
}
