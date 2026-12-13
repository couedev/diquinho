"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Mascot } from "../components/mascot";
import { QUIZ_STORAGE_KEY, type QuizAnswers } from "./quiz-data";

type CategoryIconName = "beauty" | "commerce" | "food" | "construction" | "transport";
type ConcernIconName = "wallet" | "alert" | "rules" | "limit" | "calendar";

const areas: { title: string; detail: string; icon: CategoryIconName }[] = [
  { title: "Beleza e estética", detail: "Salão, barbearia, manicure, estética", icon: "beauty" },
  { title: "Comércio e vendas", detail: "Lojas, roupas, revendas, comércio online", icon: "commerce" },
  { title: "Alimentação", detail: "Padaria, lanchonete, confeitaria, marmitas", icon: "food" },
  { title: "Construção e manutenção", detail: "Pedreiro, eletricista, pintor, mecânico", icon: "construction" },
  { title: "Transporte e entregas", detail: "Motorista, entregador, fretes", icon: "transport" },
];

const knowledgeOptions = [
  { emoji: "🤩", label: "Já estou por dentro das mudanças" },
  { emoji: "🤔", label: "Sei um pouco, mas ainda tenho dúvidas" },
  { emoji: "😕", label: "Sei muito pouco sobre o assunto" },
  { emoji: "😳", label: "Não sei praticamente nada" },
];

const concernOptions = [
  { icon: "wallet", label: "Pagar mais impostos" },
  { icon: "alert", label: "Não cumprir alguma obrigação" },
  { icon: "rules", label: "Não entender as novas regras" },
  { icon: "limit", label: "Ultrapassar o limite de faturamento" },
  { icon: "calendar", label: "Não conseguir manter meu MEI organizado" },
] satisfies { icon: ConcernIconName; label: string }[];

function CategoryIcon({ name }: { name: CategoryIconName }) {
  const shared = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "beauty":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}><circle cx="6" cy="7" r="2" /><circle cx="6" cy="17" r="2" /><path d="m8 8 10 10M8 16 18 6M16 12l2-2" /></svg>;
    case "commerce":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 9V7a3 3 0 0 1 6 0v2" /></svg>;
    case "food":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}><path d="M4 10h16l-2 9H6l-2-9ZM3 10h18M10 7c0-2 1-3 3-3M14 7c1-2 2-2 4-2" /></svg>;
    case "construction":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}><path d="m14 5 5 5-2 2-5-5-7 7-2 5 5-2 7-7M13 4l2-2 7 7-2 2" /></svg>;
    case "transport":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}><path d="M3 7h11v11H3V7ZM14 10h4l3 4v4h-7v-8Z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>;
  }
}

function Chevron() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ConcernIcon({ name }: { name: ConcernIconName }) {
  const shared = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  switch (name) {
    case "wallet":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 9h18M16 14h2" /></svg>;
    case "alert":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M12 7v6M12 17h.01" /></svg>;
    case "rules":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}><path d="M6 4h12v16H6zM9 9h6M9 13h6M9 17h4" /></svg>;
    case "limit":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}><path d="M4 19V14M9 19v-7M14 19V9M19 19V5M4 10l5-3 5 1 5-5" /></svg>;
    case "calendar":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h3M14 14h3" /></svg>;
  }
}

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [name, setName] = useState("");
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    if (step !== 4) return;

    const startedAt = performance.now();
    const progressTimer = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setLoadingProgress(Math.min(100, Math.floor((elapsed / 6000) * 100)));
    }, 250);
    const navigationTimer = window.setTimeout(() => router.replace("/oferta"), 6000);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(navigationTimer);
    };
  }, [step, router]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  function answer(key: keyof QuizAnswers, value: string) {
    const nextAnswers = { ...answers, [key]: value };
    setAnswers(nextAnswers);
    sessionStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(nextAnswers));
    setStep(step + 1);
  }

  function submitName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim().replace(/\s+/g, " ");
    if (!trimmedName) return;

    event.currentTarget.querySelector("input")?.blur();
    setLoadingProgress(0);
    answer("nome", trimmedName);
  }

  if (step === 0) {
    return (
      <main className="quiz-screen quiz-screen--area">
        <header className="quiz-area-header">
          <div className="quiz-area-mascot"><Mascot /></div>
          <h1>Qual é a sua área de atuação?</h1>
          <p>Quero conhecer um pouquinho mais sobre seu negócio.</p>
        </header>

        <div className="quiz-area-options" role="group" aria-label="Escolha sua área de atuação">
          {areas.map((area) => (
            <button className="quiz-area-option" key={area.title} type="button" onClick={() => answer("area", area.title)}>
              <span className="quiz-area-icon"><CategoryIcon name={area.icon} /></span>
              <span className="quiz-area-copy"><strong>{area.title}</strong><small>{area.detail}</small></span>
              <Chevron />
            </button>
          ))}
        </div>

        <button className="quiz-area-other" type="button" onClick={() => answer("area", "Outra área")}>
          Minha área é outra <span aria-hidden="true">→</span>
        </button>
      </main>
    );
  }

  if (step === 2) {
    return (
      <main className="quiz-screen quiz-screen--concern">
        <div className="quiz-progress" role="progressbar" aria-label="Progresso do quiz" aria-valuemin={0} aria-valuemax={100} aria-valuenow={80}>
          <span style={{ width: "80%" }} />
        </div>
        <p className="quiz-step-label">PERGUNTA 3 DE 3</p>
        <h1>Qual é a sua maior preocupação com seu MEI em 2027?</h1>

        <div className="quiz-concern-options" role="group" aria-label="Sua maior preocupação">
          {concernOptions.map((option) => (
            <button className="quiz-concern-option" key={option.label} type="button" onClick={() => answer("preocupacao", option.label)}>
              <span className="quiz-concern-icon"><ConcernIcon name={option.icon} /></span>
              <span>{option.label}</span>
              <Chevron />
            </button>
          ))}
        </div>

        <button className="quiz-back" type="button" onClick={() => setStep(1)}>Voltar</button>
      </main>
    );
  }

  if (step === 3) {
    return (
      <main className="quiz-screen quiz-screen--name">
        <div className="quiz-name-mascot"><Mascot withShadow /></div>
        <div className="quiz-progress" role="progressbar" aria-label="Progresso do quiz" aria-valuemin={0} aria-valuemax={100} aria-valuenow={90}>
          <span style={{ width: "90%" }} />
        </div>
        <h1>Como posso te chamar?</h1>
        <p>Vou usar seu nome para personalizar sua experiência.</p>
        <form onSubmit={submitName}>
          <label htmlFor="quiz-name">Seu primeiro nome</label>
          <input id="quiz-name" name="nome" type="text" autoComplete="given-name" placeholder="Digite seu nome" maxLength={60} required value={name} onChange={(event) => setName(event.target.value)} />
          <button className="quiz-name-submit" type="submit" disabled={!name.trim()}>CONTINUAR <span aria-hidden="true">→</span></button>
        </form>
        <button className="quiz-back" type="button" onClick={() => setStep(2)}>Voltar</button>
      </main>
    );
  }

  if (step === 4) {
    return (
      <main className="quiz-loading">
        <div className="quiz-loading-mascot"><Mascot withShadow /></div>
        <h1>Estou preparando algo especial para o seu MEI!</h1>
        <p>Suas respostas foram salvas para personalizar a próxima etapa.</p>
        <div className="quiz-loading-progress" role="progressbar" aria-label="Preparando sua próxima etapa" aria-valuemin={0} aria-valuemax={100} aria-valuenow={loadingProgress}>
          <span style={{ width: `${loadingProgress}%` }} />
        </div>
        <div className="quiz-loading-status"><span>Preparando sua próxima etapa...</span><span>{loadingProgress}%</span></div>
        <ul className="quiz-loading-checklist">
          <li><span className="quiz-loading-check">✓</span> Área de atuação registrada</li>
          <li><span className="quiz-loading-check">✓</span> Respostas do quiz registradas</li>
          <li><span className="quiz-loading-spinner" aria-hidden="true" /> Preparando sua próxima página</li>
        </ul>
      </main>
    );
  }

  return (
    <main className="quiz-screen quiz-screen--question">
      <header className="quiz-question-header">
        <div className="quiz-brand"><span className="quiz-brand-mascot"><Mascot /></span><span>diquinho.</span></div>
        <div className="quiz-progress" role="progressbar" aria-label="Progresso do quiz" aria-valuemin={0} aria-valuemax={100} aria-valuenow={55}>
          <span style={{ width: "55%" }} />
        </div>
        <p className="quiz-step-label">PERGUNTA 2 DE 3</p>
        <h1>O quanto você sabe sobre a reforma tributária e as mudanças para o MEI em 2027?</h1>
      </header>

      <div className="quiz-question-options" role="group" aria-label="Seu conhecimento sobre as mudanças">
        {knowledgeOptions.map((option) => (
          <button className="quiz-question-option" key={option.label} type="button" onClick={() => answer("conhecimento", option.label)}>
            <span className="quiz-question-emoji" aria-hidden="true">{option.emoji}</span>
            <span>{option.label}</span>
            <Chevron />
          </button>
        ))}
      </div>

      <button className="quiz-back" type="button" onClick={() => setStep(step - 1)}>Voltar</button>
    </main>
  );
}
