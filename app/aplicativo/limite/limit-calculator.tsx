"use client";

import Link from "next/link";
import { useState } from "react";
import { Mascot } from "../../components/mascot";
import { applicableLimitCents, meiLimits, parseMoneyCents, revenueCents, simulatedBalanceCents, type LimitYear } from "./limit-config";
import styles from "./page.module.css";

const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const years = Object.keys(meiLimits).map(Number) as LimitYear[];
const currencyFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const inputFormatter = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

type YearEntries = { annual: string; months: string[]; sale: string };
type Mode = "annual" | "monthly";

function blankEntries(): YearEntries {
  return { annual: "", months: Array(12).fill(""), sale: "" };
}

function money(cents: number) {
  return currencyFormatter.format(cents / 100);
}

function sanitizeMoneyInput(raw: string) {
  const comma = raw.indexOf(",");
  const whole = (comma < 0 ? raw : raw.slice(0, comma)).replace(/\D/g, "").slice(0, 11);
  if (comma < 0) return whole;
  const fraction = raw.slice(comma + 1).replace(/\D/g, "").slice(0, 2);
  return `${whole},${fraction}`;
}

function MoneyInput({ id, value, onChange }: { id: string; value: string; onChange: (value: string) => void }) {
  return (
    <div className={styles.moneyInput}>
      <span aria-hidden="true">R$</span>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder="0,00"
        value={value}
        onChange={(event) => onChange(sanitizeMoneyInput(event.target.value))}
        onBlur={() => { if (value) onChange(inputFormatter.format(parseMoneyCents(value) / 100)); }}
      />
    </div>
  );
}

export function LimitCalculator() {
  const [year, setYear] = useState<LimitYear>(2026);
  const [openingDate, setOpeningDate] = useState("");
  const [mode, setMode] = useState<Mode>("annual");
  const [entriesByYear, setEntriesByYear] = useState<Record<LimitYear, YearEntries>>({ 2026: blankEntries(), 2027: blankEntries() });
  const entries = entriesByYear[year];
  const configured = meiLimits[year];
  const limit = applicableLimitCents(year, openingDate);
  const revenue = revenueCents(mode, entries.annual, entries.months);
  const balance = limit === null ? 0 : limit - revenue;
  const simulationBalance = limit === null ? null : simulatedBalanceCents(limit, revenue, entries.sale);
  const progress = limit === null ? 0 : Math.min(100, Math.round((revenue / limit) * 100));
  const openingYear = openingDate ? Number(openingDate.slice(0, 4)) : null;
  const monthsActive = openingYear === year ? 13 - Number(openingDate.slice(5, 7)) : null;
  const simulationIntro = configured.conditional ? "No cenário previsto, com essa venda" : "Com essa venda";

  function updateEntries(update: Partial<YearEntries>) {
    setEntriesByYear((previous) => ({ ...previous, [year]: { ...previous[year], ...update } }));
  }

  function updateMonth(index: number, value: string) {
    const updated = [...entries.months];
    updated[index] = value;
    updateEntries({ months: updated });
  }

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <header className={styles.header}>
          <Link href="/aplicativo" className={styles.brand} aria-label="Voltar ao início do aplicativo">
            <span className={styles.brandMascot}><Mascot /></span>
            <span>diquinho<span className={styles.brandPeriod}>.</span></span>
          </Link>
          <span className={styles.yearBadge}>{year}</span>
        </header>

        <main className={styles.main}>
          <p className={styles.kicker}>Limite do MEI</p>
          <h1>Limite anual de faturamento</h1>
          <p className={styles.intro}>Veja quanto ainda dá pra faturar este ano.</p>

          <div className={styles.settings}>
            <label>
              <span>Ano de referência</span>
              <select value={year} onChange={(event) => setYear(Number(event.target.value) as LimitYear)}>
                {years.map((availableYear) => <option key={availableYear} value={availableYear}>{availableYear}</option>)}
              </select>
            </label>
            <label>
              <span>Data de abertura</span>
              <input type="date" value={openingDate} onChange={(event) => setOpeningDate(event.target.value)} aria-describedby="opening-hint" />
            </label>
          </div>
          <p id="opening-hint" className={styles.fieldHint}>Se abriu antes do ano escolhido, pode deixar a data em branco.</p>

          {configured.conditional && (
            <p className={styles.conditionNote}>O teto de 2027 está na LC 238/2026, mas sua aplicação depende da previsão da renúncia na lei orçamentária. Os resultados abaixo são uma simulação desse cenário.</p>
          )}

          {mode === "annual" ? (
            <section className={styles.inputCard} aria-labelledby="annual-heading">
              <h2 id="annual-heading"><label htmlFor="annual-revenue">Quanto você já faturou no ano?</label></h2>
              <MoneyInput id="annual-revenue" value={entries.annual} onChange={(value) => updateEntries({ annual: value })} />
              <p>Some vendas e serviços, sem descontar os gastos.</p>
              <button type="button" className={styles.modeButton} onClick={() => setMode("monthly")}>Preencher mês a mês</button>
            </section>
          ) : (
            <section className={styles.inputCard} aria-labelledby="monthly-heading">
              <h2 id="monthly-heading">Faturamento mês a mês</h2>
              <p className={styles.monthIntro}>Preencha os meses que já têm. Os vazios ficam de fora da soma.</p>
              <div className={styles.monthGrid}>
                {months.map((month, index) => (
                  <label key={month}>
                    <span>{month}</span>
                    <MoneyInput id={`revenue-${index}`} value={entries.months[index]} onChange={(value) => updateMonth(index, value)} />
                  </label>
                ))}
              </div>
              <div className={styles.monthTotal}><span>Total no ano</span><strong>{money(revenue)}</strong></div>
              <button type="button" className={styles.modeButton} onClick={() => setMode("annual")}>Usar total do ano</button>
            </section>
          )}

          {limit === null ? (
            <p className={styles.dateError} role="alert">A data de abertura precisa ser do ano escolhido ou anterior.</p>
          ) : (
            <section className={`${styles.resultCard} ${balance < 0 ? styles.resultOver : ""}`} aria-labelledby="result-heading" aria-live="polite">
              <h2 id="result-heading">{balance < 0 ? (configured.conditional ? "Passaria do limite previsto" : "Você passou do limite") : (configured.conditional ? "Ainda caberia no limite previsto" : "Ainda cabe no seu limite")}</h2>
              <p className={styles.resultAmount}>{money(Math.abs(balance))}</p>
              <div className={styles.progressTrack} role="progressbar" aria-label="Percentual do limite usado" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
                <span style={{ width: `${progress}%` }} />
              </div>
              <div className={styles.resultStats}>
                <p><span>Já faturou</span><strong>{money(revenue)}</strong></p>
                <p><span>{configured.conditional ? "Limite previsto" : "Limite aplicável"}</span><strong>{money(limit)}</strong></p>
              </div>
              {monthsActive !== null && <p className={styles.proratedNote}>Proporcional a {monthsActive} {monthsActive === 1 ? "mês" : "meses"}, incluindo o mês de abertura.</p>}
            </section>
          )}

          <section className={styles.simulationCard} aria-labelledby="simulation-heading">
            <h2 id="simulation-heading">Simular uma venda</h2>
            <p>Teste um valor sem alterar o faturamento acima.</p>
            <label htmlFor="sale-amount" className={styles.visuallyHidden}>Valor da venda para simular</label>
            <MoneyInput id="sale-amount" value={entries.sale} onChange={(value) => updateEntries({ sale: value })} />
            {simulationBalance !== null && entries.sale && (
              <p className={styles.simulationResult} aria-live="polite">
                {simulationBalance >= 0 ? <>{simulationIntro}, ainda caberiam <strong>{money(simulationBalance)}</strong>.</> : <>{simulationIntro}, você passaria <strong>{money(Math.abs(simulationBalance))}</strong> do limite.</>}
              </p>
            )}
          </section>

          <p className={styles.sourceNote}>Para o MEI comum. O MEI Caminhoneiro tem limite próprio. <a href={configured.sourceUrl} target="_blank" rel="noreferrer">Fonte oficial do limite de {year}</a>.</p>
        </main>
      </div>
    </div>
  );
}
