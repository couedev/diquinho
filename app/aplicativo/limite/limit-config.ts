// Valores em centavos para preservar os centavos do limite proporcional.
export const meiLimits = {
  2026: {
    annualCents: 8_100_000,
    openingMonthCents: 675_000,
    conditional: false,
    sourceUrl: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/novembro/simples-nacional-entenda-as-regras-da-resolucao-cgsn-no-183-2025-e-se-proteja-contra-fake-news",
  },
  2027: {
    annualCents: 11_000_000,
    openingMonthCents: 916_667,
    conditional: true,
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm",
  },
} as const;

export type LimitYear = keyof typeof meiLimits;

export function applicableLimitCents(year: LimitYear, openingDate: string): number | null {
  const configured = meiLimits[year];
  if (!openingDate) return configured.annualCents;

  const [openingYear, openingMonth] = openingDate.split("-").map(Number);
  if (!openingYear || !openingMonth || openingMonth < 1 || openingMonth > 12 || openingYear > year) return null;
  if (openingYear < year) return configured.annualCents;

  const monthsActive = 13 - openingMonth;
  return Math.min(configured.annualCents, configured.openingMonthCents * monthsActive);
}

export function parseMoneyCents(raw: string): number {
  const withoutGrouping = raw.replace(/\./g, "");
  const [whole = "", ...fractionParts] = withoutGrouping.split(",");
  const wholeDigits = whole.replace(/\D/g, "");
  const fractionDigits = fractionParts.join("").replace(/\D/g, "").slice(0, 2).padEnd(2, "0");
  return Number(wholeDigits || "0") * 100 + Number(fractionDigits);
}

export function revenueCents(mode: "annual" | "monthly", annualInput: string, monthInputs: readonly string[]): number {
  return mode === "annual"
    ? parseMoneyCents(annualInput)
    : monthInputs.reduce((total, value) => total + (value.trim() ? parseMoneyCents(value) : 0), 0);
}

export function simulatedBalanceCents(limitCents: number, revenue: number, saleInput: string): number {
  return limitCents - revenue - parseMoneyCents(saleInput);
}
