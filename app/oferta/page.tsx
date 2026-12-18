"use client";

import { useState, useSyncExternalStore, type MouseEvent } from "react";
import Image from "next/image";
import "../shinne.css";
import { QUIZ_STORAGE_KEY, type QuizAnswers } from "../quiz/quiz-data";
import { appendCampaignParams, campaignParamsFromSearch, UTMIFY_STORAGE_KEY } from "../../lib/utmify";
import { getOfferCopy } from "./offer-copy";
import styles from "./page.module.css";

const priceOptions = {
  basic: [
    { label: "R$ 17,00", href: "https://pay.sereja.com.br/checkout/0HzN4Pzy" },
    { label: "R$ 10,00", href: "https://pay.sereja.com.br/checkout/0HzN4Pzy?p=oferta10" },
  ],
  complete: [
    { label: "R$ 37,00", href: "https://pay.sereja.com.br/checkout/0HzN4Pzy?p=oferta37" },
    { label: "R$ 27,00", href: "https://pay.sereja.com.br/checkout/0HzN4Pzy?p=oferta27" },
  ],
} as const;
const priceSelectionKey = "diquinho:offer-prices:v1";
let inMemoryPriceSelection: string | null = null;

const carouselSlides = [
  { src: "/carrossel/carr-mei-01.png", alt: "Mapa visual sobre o que muda para o MEI em 2027", width: 438, height: 795 },
  { src: "/carrossel/carr-mei-02.png", alt: "Mapa visual sobre o teto de faturamento do MEI em 2027", width: 434, height: 789 },
  { src: "/carrossel/carr-mei-03.png", alt: "Mapa visual sobre a contratação de dois funcionários pelo MEI", width: 433, height: 783 },
  { src: "/carrossel/carr-mei-04.png", alt: "Mapa visual sobre split payment e o DAS do MEI", width: 435, height: 744 },
  { src: "/carrossel/carr-mei-06.png", alt: "Mapa visual sobre IBS e CBS no DAS do MEI", width: 441, height: 820 },
  { src: "/carrossel/carr-mei-07.png", alt: "Mapa visual sobre o suposto cadastro do Pix MEI", width: 434, height: 783 },
  { src: "/carrossel/carr-mei-08.png", alt: "Mapa visual sobre as regras do MEI Caminhoneiro", width: 438, height: 797 },
];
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

function tagCheckoutLink(event: MouseEvent<HTMLAnchorElement>) {
  let campaign = campaignParamsFromSearch(window.location.search);
  if (!campaign) {
    try {
      campaign = sessionStorage.getItem(UTMIFY_STORAGE_KEY) ?? "";
    } catch {
      // O link de checkout continua acessível sem armazenamento.
    }
  }

  if (campaign) {
    event.currentTarget.href = appendCampaignParams(event.currentTarget.href, campaign);
  }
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

function getStoredPriceSelection() {
  try {
    const stored = localStorage.getItem(priceSelectionKey);
    if (stored && /^[01]:[01]$/.test(stored)) return stored;
  } catch {
    // O sorteio continua funcionando quando o armazenamento está indisponível.
  }
  return inMemoryPriceSelection;
}

function subscribeToPriceSelection(onChange: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === priceSelectionKey) onChange();
  };
  window.addEventListener("storage", handleStorage);

  if (!getStoredPriceSelection()) {
    const selection = `${Math.floor(Math.random() * 2)}:${Math.floor(Math.random() * 2)}`;
    inMemoryPriceSelection = selection;
    try {
      localStorage.setItem(priceSelectionKey, selection);
    } catch {
      // Mantém o valor durante esta visita mesmo sem armazenamento.
    }
    onChange();
  }

  return () => window.removeEventListener("storage", handleStorage);
}

function getServerPriceSelection() {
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
  const priceSelection = useSyncExternalStore(subscribeToPriceSelection, getStoredPriceSelection, getServerPriceSelection);
  const basicPrice = priceSelection ? priceOptions.basic[Number(priceSelection[0])] : null;
  const completePrice = priceSelection ? priceOptions.complete[Number(priceSelection[2])] : null;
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
                {carouselSlides.map((slide) => (
                  <li className={styles.mapCard} key={slide.src}>
                    <Image
                      src={slide.src}
                      alt={duplicate ? "" : slide.alt}
                      width={slide.width}
                      height={slide.height}
                      sizes="(max-width: 600px) 180px, 210px"
                      className={styles.mapImage}
                    />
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

        <Image
          src="/carrossel-diquinho.webp"
          alt="Prévia dos mapas visuais do Diquinho para MEI"
          width={1774}
          height={887}
          className={styles.receiveImage}
          sizes="(max-width: 640px) 100vw, 640px"
        />

        <div className={styles.featureList}>
          <article className={`${styles.feature} ${styles.previewFeature}`}>
            <div className={styles.featureCopy}>
              <p className={styles.featureLabel}>Calculadora Limite do MEI</p>
              <h3>Quanto ainda cabe no meu limite?</h3>
              <p>
                {copy.area.calculatorIntro}
              </p>
              <p className={styles.areaLabel}>{copy.area.label}</p>
              <span className={styles.featureBadge}>No plano Completo</span>
            </div>
            <Image
              src="/diquinho-calculadora-2027.webp"
              alt="Tela da calculadora Limite do MEI com uma venda simulada"
              width={1122}
              height={1402}
              className={styles.previewImage}
            />
          </article>

          <article className={`${styles.feature} ${styles.previewFeature}`}>
            <div className={styles.featureCopy}>
              <p className={styles.featureLabel}>Calendário MEI</p>
              <h3>Quando vence meu próximo DAS?</h3>
              <p>
                Abra o calendário e veja de cara a data do próximo pagamento e a qual mês a guia se refere.
              </p>
            </div>
            <Image
              src="/calendario.webp"
              alt="Tela do Calendário MEI com o próximo vencimento do DAS em destaque"
              width={1122}
              height={1402}
              className={styles.previewImage}
            />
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
            <p className={styles.planPrice} aria-live="polite">{basicPrice?.label ?? "\u00a0"}</p>
            {basicPrice ? (
              <a className={styles.planAction} href={basicPrice.href} onClick={tagCheckoutLink}>Quero o Básico</a>
            ) : (
              <span className={styles.planAction}>Quero o Básico</span>
            )}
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
            <p className={styles.planPrice} aria-live="polite">{completePrice?.label ?? "\u00a0"}</p>
            {completePrice ? (
              <a className={`${styles.planAction} ${styles.planActionFeatured} shine-button`} href={completePrice.href} onClick={tagCheckoutLink}>
                <span className="shine-button__text">Quero o Completo</span>
              </a>
            ) : (
              <span className={`${styles.planAction} ${styles.planActionFeatured} shine-button`}>
                <span className="shine-button__text">Quero o Completo</span>
              </span>
            )}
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
