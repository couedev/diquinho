"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CalendarDays } from "lucide-react";
import { Mascot } from "../../components/mascot";
import styles from "./page.module.css";

const competenceMonths = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];
const shortMonths = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

function dateKey(date: Date) {
  return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
}

const deadlines = competenceMonths.map((competence, monthIndex) => {
  const due = new Date(2027, monthIndex + 1, 20);
  while (due.getDay() === 0 || due.getDay() === 6) due.setDate(due.getDate() + 1);

  const day = String(due.getDate()).padStart(2, "0");
  const month = shortMonths[due.getMonth()];
  const isoDate = `${due.getFullYear()}-${String(due.getMonth() + 1).padStart(2, "0")}-${day}`;

  return { competence, day, month, isoDate, key: dateKey(due) };
});

function subscribeToDateChange(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  window.addEventListener("focus", onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onChange);
  };
}

function currentDateKey() {
  return dateKey(new Date());
}

export function CalendarView() {
  const today = useSyncExternalStore(subscribeToDateChange, currentDateKey, () => 0);
  const nextIndex = deadlines.findIndex((deadline) => deadline.key >= today);
  const next = deadlines[nextIndex];
  const others = nextIndex >= 0 ? deadlines.slice(nextIndex + 1, nextIndex + 4) : [];

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <header className={styles.header}>
          <Link href="/aplicativo" className={styles.brand} aria-label="Voltar ao início do aplicativo">
            <span className={styles.brandMascot}><Mascot /></span>
            <span>diquinho<span className={styles.brandPeriod}>.</span></span>
          </Link>
        </header>

        <main className={styles.main}>
          <p className={styles.kicker}>Suas ferramentas</p>
          <h1>Calendário MEI</h1>
          <p className={styles.intro}>Acompanhe os vencimentos do seu DAS.</p>

          <section className={styles.nextDue} aria-labelledby="next-due-title">
            <div className={styles.nextHeader}>
              <h2 id="next-due-title">{next ? "Próximo vencimento" : "Calendário de 2027 concluído"}</h2>
              <CalendarDays size={23} strokeWidth={1.8} aria-hidden="true" />
            </div>
            {next ? (
              <>
                <p className={styles.nextDate}><time dateTime={next.isoDate}>{next.day} {next.month}</time></p>
                <p className={styles.nextDescription}>DAS de {next.competence} de 2027</p>
              </>
            ) : (
              <p className={styles.completeMessage}>Consulte o PGMEI para as competências seguintes.</p>
            )}
          </section>

          {others.length > 0 && (
            <section className={styles.otherDues} aria-labelledby="other-dues-title">
              <h2 id="other-dues-title">Outros vencimentos</h2>
              <ul className={styles.dueList}>
                {others.map((deadline) => (
                  <li key={deadline.competence}>
                    <span>DAS de {deadline.competence}</span>
                    <time dateTime={deadline.isoDate}>{deadline.day} {deadline.month.toLowerCase()}</time>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className={styles.info}>
            O DAS normalmente vence dia 20 do mês seguinte. Se não houver expediente bancário, passa para o próximo dia útil. Confira a data na guia emitida pelo PGMEI. Fonte: <a href="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/setembro/cartao-de-credito-e-uma-nova-opcao-de-pagamento-do-das-para-o-mei/manual_pgmei_2018.pdf" target="_blank" rel="noreferrer">Receita Federal</a>.
          </p>
          <p className={styles.period}>Competências de 2027</p>
        </main>
      </div>
    </div>
  );
}
