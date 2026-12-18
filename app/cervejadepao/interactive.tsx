"use client";

import { useState } from "react";
import { Heart, Play } from "lucide-react";
import styles from "./page.module.css";

type CarouselKind = "material" | "fruit" | "recipeVideo" | "communityVideo";

const carouselText: Record<CarouselKind, { title: string; detail: string }> = {
  material: { title: "Imagem do material", detail: "Espaço para inserir depois" },
  fruit: { title: "Cerveja com frutas", detail: "Espaço para inserir depois" },
  recipeVideo: { title: "Vídeo rápido da receita", detail: "Espaço para inserir depois" },
  communityVideo: { title: "Vídeo de quem fez", detail: "Espaço para inserir depois" },
};

export function MediaCarousel({ label, kind, count }: { label: string; kind: CarouselKind; count: number }) {
  const isVideo = kind === "recipeVideo" || kind === "communityVideo";
  return (
    <div className={styles.carousel}>
      <div className={styles.carouselViewport} role="region" aria-roledescription="carrossel" aria-label={label} tabIndex={0}>
        <div className={styles.carouselTrack}>
          {[false, true].map((duplicate) => (
            <ul className={styles.carouselSet} aria-hidden={duplicate} key={String(duplicate)}>
              {Array.from({ length: count }, (_, index) => (
                <li className={`${styles.carouselCard} ${isVideo ? styles.videoCard : ""}`} key={index} aria-label={duplicate ? undefined : `${index + 1} de ${count}`}>
                  <div className={styles.carouselPlaceholder}>
                    {isVideo ? <Play size={28} fill="currentColor" aria-hidden="true" /> : <span className={styles.placeholderIcon} aria-hidden="true">✦</span>}
                    <strong>{carouselText[kind].title} {String(index + 1).padStart(2, "0")}</strong>
                    <span>{carouselText[kind].detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

const comments = [
  { name: "Carlos M.", likes: 24 },
  { name: "Rafael P.", likes: 18 },
  { name: "João V.", likes: 31 },
  { name: "Marcos A.", likes: 12 },
  { name: "Ana L.", likes: 27 },
];

const placeholderComment = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor.";

export function Comments() {
  const [liked, setLiked] = useState<boolean[]>(() => comments.map(() => false));

  function toggleLike(index: number) {
    setLiked((current) => current.map((value, itemIndex) => itemIndex === index ? !value : value));
  }

  return (
    <div className={styles.commentsGrid}>
      {comments.map((comment, index) => (
        <article className={styles.commentCard} key={comment.name}>
          <div className={styles.commentPhoto} role="img" aria-label={`Espaço reservado para foto quadrada de ${comment.name}`}>
            <span aria-hidden="true">✦</span>
            <small>Foto quadrada</small>
          </div>
          <div className={styles.commentBody}>
            <h3>{comment.name}</h3>
            <p>{placeholderComment}</p>
            <div className={styles.likeRow}>
              <span>{comment.likes + Number(liked[index])} curtidas</span>
              <button className={liked[index] ? styles.likedButton : styles.likeButton} type="button" onClick={() => toggleLike(index)} aria-label={`${liked[index] ? "Remover curtida de" : "Curtir"} comentário de ${comment.name}`} aria-pressed={liked[index]}>
                <Heart size={18} fill={liked[index] ? "currentColor" : "none"} aria-hidden="true" />
                <span>{liked[index] ? "Curtido" : "Curtir"}</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

const faqItems = [
  { question: "Preciso de equipamento de cervejaria?", answer: "Não. O guia foi pensado para um preparo caseiro, com utensílios comuns. Confira a lista antes de começar." },
  { question: "Posso começar a fazer hoje?", answer: "Sim. Você pode separar os ingredientes e iniciar o passo a passo hoje. O tempo até a bebida ficar pronta depende das etapas da receita." },
  { question: "Qual é a diferença entre os planos?", answer: "O Básico inclui a receita principal e o passo a passo. O Completo acrescenta vídeos rápidos das receitas, vídeos feitos por outras pessoas e variações premium, incluindo receitas com frutas." },
  { question: "Como recebo o material?", answer: "O material é digital. Após a confirmação do pagamento, você receberá as informações para acessar o aplicativo." },
  { question: "Como funciona a garantia de 15 dias?", answer: "Você pode conhecer o material e solicitar o reembolso em até 15 dias após a compra, se ele não fizer sentido para você." },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={styles.faqList}>
      {faqItems.map((item, index) => (
        <div className={styles.faqItem} key={item.question}>
          <h3>
            <button type="button" className={styles.faqQuestion} aria-expanded={openIndex === index} aria-controls={`beer-faq-${index}`} onClick={() => setOpenIndex((current) => current === index ? null : index)}>
              <span>{item.question}</span><span className={styles.faqToggle} aria-hidden="true">{openIndex === index ? "−" : "+"}</span>
            </button>
          </h3>
          <div className={styles.faqAnswer} id={`beer-faq-${index}`} hidden={openIndex !== index}><p>{item.answer}</p></div>
        </div>
      ))}
    </div>
  );
}
