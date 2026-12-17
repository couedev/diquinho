"use client";

import { useState, useSyncExternalStore, type MouseEvent } from "react";
import Image from "next/image";
import "../shinne.css";
import { QUIZ_STORAGE_KEY, type QuizAnswers } from "../quiz/quiz-data";
import { getOfferCopy } from "./offer-copy";
import styles from "./page.module.css";

const mapSlots = [1, 2, 3, 4];
const basicBenefits = [
  "Mais de 60 mapas visuais sobre o MEI",
  "Explicações simples sobre as mudanças de 2027",
  "Guias de DAS, nota fiscal, faturamento e prazos",
  "Busca por assunto para encontrar a resposta certa",
  "Favoritos para guardar os mapas mais úteis",
  "Calendário com o próximo vencimento do DAS",
  "Consulta pelo celular quando quiser",
];
const completeExtras = [
  "Mapas em PDF para salvar ou imprimir",
  "Calculadora do limite de faturamento do MEI comum",
  "Faturamento informado pelo total do ano ou mês a mês",
  "Valor que ainda cabe no limite do ano escolhido",
  "Simulação de uma venda antes de fechar o negócio",
  "Cálculo proporcional para quem abriu o MEI no ano",
  "Consulta ao cenário previsto para o limite de 2027",
];
const upcomingBenefits = [
  "Notificações quando uma regra do MEI mudar",
  "Chat com o Diquinho para tirar dúvidas",
];
const faqItems = [
  {
    question: "Posso usar pelo celular?",
    answer: "Sim. Os guias foram feitos pra consultar direto no celular.",
  },
  {
    question: "Posso imprimir os guias?",
    answer: "No plano Completo, você pode baixar os materiais disponíveis pra imprimir.",
  },
  {
    question: "Como funciona a calculadora?",
    answer: "Você informa o faturamento do ano ou preenche mês a mês. A calculadora mostra quanto ainda cabe no seu limite e permite simular uma venda sem alterar o total registrado.",
  },
  {
    question: "O Diquinho substitui um contador?",
    answer: "Não. É um material educativo pra ajudar você a entender as regras e saber o que conferir no seu caso.",
  },
];

function scrollToPlans(event: MouseEvent<HTMLAnchorElement>) {
  const section = document.getElementById("planos");
  if (!section) return;

  event.preventDefault();
  section.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
}

function subscribeToQuiz(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function getStoredQuiz() {
  try {
    return sessionStorage.getItem(QUIZ_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerQuiz() {
  return null;
}

function parseQuizAnswers(stored: string | null): QuizAnswers {
  if (!stored) return {};

  try {
    const parsed: unknown = JSON.parse(stored);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const values = parsed as Record<string, unknown>;
      return {
        area: typeof values.area === "string" ? values.area : undefined,
        conhecimento: typeof values.conhecimento === "string" ? values.conhecimento : undefined,
        preocupacao: typeof values.preocupacao === "string" ? values.preocupacao : undefined,
      };
    }
  } catch {
    // A visita direta à oferta continua com a versão padrão.
  }

  return {};
}

export default function OfertaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const storedQuiz = useSyncExternalStore(subscribeToQuiz, getStoredQuiz, getServerQuiz);
  const answers = parseQuizAnswers(storedQuiz);
  const copy = getOfferCopy(answers);

  return (
    <main className={styles.offer}>
      <h1>{copy.knowledge.headline}</h1>
      <p className={styles.subtitle}>
        {copy.knowledge.subtitle}
      </p>

      <div className={styles.media}>
        <svg
          aria-hidden="true"
          fill="none"
          viewBox="0 0 64 64"
          className={styles.mediaIcon}
        >
          <rect x="8" y="12" width="48" height="40" rx="6" />
          <circle cx="23" cy="26" r="4" />
          <path d="m12 45 13-13 10 9 8-7 9 10" />
        </svg>
        <span>Espaço para imagem ou vídeo do app</span>
      </div>

      <a className={`${styles.button} shine-button`} href="#planos" onClick={scrollToPlans}>
        <span className="shine-button__text">QUERO ME ATUALIZAR</span>
      </a>

      {copy.concern && (
        <section className={styles.concernSection} aria-labelledby="concern-heading">
          <p className={styles.concernLabel}>Sobre a sua maior preocupação</p>
          <h2 id="concern-heading">{copy.concern.headline}</h2>
          <p>{copy.concern.detail}</p>
        </section>
      )}

      <section className={styles.mapsSection} aria-labelledby="maps-heading">
        <h2 id="maps-heading">DÚVIDAS DE MEI EXPLICADAS DE FORMA SIMPLES E VISUAL</h2>
        <p>{copy.knowledge.mapsIntro}</p>

        <div className={styles.mapViewport}>
          <div className={styles.mapTrack}>
            {[false, true].map((duplicate) => (
              <ul className={styles.mapSet} aria-hidden={duplicate} key={String(duplicate)}>
                {mapSlots.map((number) => (
                  <li className={styles.mapCard} key={number}>
                    <span className={styles.mapCardNumber}>MAPA {String(number).padStart(2, "0")}</span>
                    <span className={styles.mapPlaceholder}>
                      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                        <rect x="5" y="8" width="38" height="32" rx="4" />
                        <circle cx="17" cy="19" r="3" />
                        <path d="m9 34 11-10 7 6 6-5 6 9" />
                      </svg>
                      Imagem do mapa {String(number).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.receiveSection} aria-labelledby="receive-heading">
        <h2 id="receive-heading">VEJA O QUE VOCÊ VAI RECEBER NO DIQUINHO</h2>
        <p className={styles.receiveLead}>Mais de 60 mapas visuais para consultar no app quando quiser!</p>
        <p className={styles.receiveDetails}>
          Pesquise por <strong>DAS</strong>, <strong>nota fiscal</strong> e <strong>prazos</strong>. Tudo atualizado para 2027.
        </p>

        <div className={styles.receiveImage} role="img" aria-label="Espaço reservado para uma imagem dos mapas no aplicativo">
          <svg className={styles.mediaIcon} aria-hidden="true" fill="none" viewBox="0 0 64 64">
            <rect x="8" y="12" width="48" height="40" rx="6" />
            <circle cx="23" cy="26" r="4" />
            <path d="m12 45 13-13 10 9 8-7 9 10" />
          </svg>
          <span>Espaço para imagem dos mapas</span>
        </div>

        <div className={styles.featureList}>
          <article className={styles.feature}>
            <div className={styles.featureCopy}>
              <p className={styles.featureLabel}>Calculadora Limite do MEI</p>
              <h3>Quanto ainda cabe no meu limite?</h3>
              <p>
                {copy.area.calculatorIntro}
              </p>
              <p className={styles.areaLabel}>{copy.area.label}</p>
              <span className={styles.featureBadge}>No plano Completo</span>
            </div>
            <div
              className={styles.phonePlaceholder}
              role="img"
              aria-label="Espaço reservado para print da calculadora com uma venda simulada"
            >
              <span>Print da calculadora<br />com venda simulada</span>
            </div>
          </article>

          <article className={styles.feature}>
            <div className={styles.featureCopy}>
              <p className={styles.featureLabel}>Calendário MEI</p>
              <h3>Quando vence meu próximo DAS?</h3>
              <p>
                Abra o calendário e veja de cara a data do próximo pagamento e a qual mês a guia se refere.
              </p>
            </div>
            <div
              className={styles.phonePlaceholder}
              role="img"
              aria-label="Espaço reservado para print do calendário com o próximo vencimento em destaque"
            >
              <span>Print do calendário<br />com próximo vencimento</span>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.pricingSection} id="planos" aria-labelledby="pricing-heading">
        <h2 id="pricing-heading">Escolha seu plano</h2>
        <div className={styles.planGrid}>
          <article className={styles.planCard}>
            <h3>Básico</h3>
            <p className={styles.planDescription}>As respostas essenciais para consultar no dia a dia.</p>
            <ul className={styles.planBenefits}>
              {basicBenefits.map((benefit) => (
                <li key={benefit}><span className={styles.planCheck} aria-hidden="true">✓</span><span>{benefit}</span></li>
              ))}
            </ul>
            <span className={styles.planAction}>Quero o Básico</span>
            <p className={styles.planAccess}>Acesso vitalício</p>
          </article>

          <article className={`${styles.planCard} ${styles.planCardFeatured}`}>
            <span className={styles.featuredTag}>RECOMENDADO</span>
            <h3>Completo</h3>
            <p className={styles.planDescription}>Tudo para consultar, imprimir e fazer as contas antes de decidir.</p>
            <ul className={styles.planBenefits}>
              {basicBenefits.map((benefit) => (
                <li key={benefit}><span className={styles.planCheck} aria-hidden="true">✓</span><span>{benefit}</span></li>
              ))}
            </ul>
            <p className={styles.planExtrasHeading}>E mais no Completo</p>
            <ul className={`${styles.planBenefits} ${styles.planExtraBenefits}`}>
              {completeExtras.map((benefit) => (
                <li key={benefit}><span className={styles.planCheck} aria-hidden="true">✓</span><span>{benefit}</span></li>
              ))}
              {upcomingBenefits.map((benefit) => (
                <li className={styles.upcomingBenefit} key={benefit}>
                  <span className={styles.planCheck} aria-hidden="true">✓</span>
                  <span>{benefit} <span className={styles.upcomingTag}>Em breve</span></span>
                </li>
              ))}
            </ul>
            <span className={`${styles.planAction} ${styles.planActionFeatured} shine-button`}>
              <span className="shine-button__text">Quero o Completo</span>
            </span>
            <p className={styles.planAccess}>Acesso vitalício</p>
          </article>
        </div>
      </section>

      <section className={styles.guaranteeSection} aria-labelledby="guarantee-heading">
        <div className={styles.guaranteeVisual}>
          <Image
            className={styles.guaranteeSeal}
            src="/garantia-15-dias.png"
            alt="Selo de garantia de 15 dias com 100% do dinheiro de volta"
            width={227}
            height={220}
          />
        </div>
        <div className={styles.guaranteeCopy}>
          <p className={styles.guaranteeEyebrow}>COMPRA COM TRANQUILIDADE</p>
          <h2 id="guarantee-heading">Você tem <span>15 dias</span> para conhecer o Diquinho.</h2>
          <p>Explore os mapas no seu ritmo. Se o Diquinho não fizer sentido para você, peça o reembolso em até 15 dias após a compra.</p>
        </div>
      </section>

      <section className={styles.faqSection} aria-labelledby="faq-heading">
        <h2 id="faq-heading">Perguntas frequentes</h2>
        <div className={styles.faqList}>
          {faqItems.map((item, index) => (
            <div className={styles.faqItem} key={item.question}>
              <h3>
                <button
                  className={styles.faqQuestion}
                  type="button"
                  aria-expanded={openFaq === index}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpenFaq((current) => current === index ? null : index)}
                >
                  <span>{item.question}</span>
                  <span className={styles.faqToggleIcon} aria-hidden="true">{openFaq === index ? "−" : "+"}</span>
                </button>
              </h3>
              <div className={styles.faqAnswer} id={`faq-answer-${index}`} hidden={openFaq !== index}>
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <strong>Diquinho para MEI</strong>
        <div className={styles.footerItems}>
          <span>Suporte</span>
          <span>Termos de uso</span>
          <span>Política de privacidade</span>
        </div>
      </footer>
    </main>
  );
}
