"use client";

import { useRef, type MouseEvent } from "react";
import { Check, X } from "lucide-react";
import { appendCampaignParams, campaignParamsFromSearch, UTMIFY_STORAGE_KEY } from "../../lib/utmify";
import styles from "./page.module.css";

const basicCheckout = "https://pay.sereja.com.br/checkout/0HzN4Pzy?p=oferta10";
const completeCheckout = "https://pay.sereja.com.br/checkout/0HzN4Pzy?p=oferta27";
const upsellCheckout = "https://pay.sereja.com.br/checkout/0HzN4Pzy";

function tagCheckoutLink(event: MouseEvent<HTMLAnchorElement>) {
  let campaign = campaignParamsFromSearch(window.location.search);
  if (!campaign) {
    try {
      campaign = sessionStorage.getItem(UTMIFY_STORAGE_KEY) ?? "";
    } catch {
      // O checkout continua acessível sem armazenamento.
    }
  }

  if (campaign) {
    event.currentTarget.href = appendCampaignParams(event.currentTarget.href, campaign);
  }
}

export function BasicPlanAction() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button className={styles.planAction} type="button" onClick={() => dialogRef.current?.showModal()}>Quero o Básico</button>
      <dialog
        className={styles.upsellDialog}
        ref={dialogRef}
        aria-labelledby="beer-upsell-heading"
        aria-describedby="beer-upsell-description"
        onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}
      >
        <button className={styles.upsellClose} type="button" aria-label="Fechar oferta" onClick={() => dialogRef.current?.close()}><X size={20} aria-hidden="true" /></button>
        <span className={styles.upsellEyebrow}>OFERTA ESPECIAL PARA VOCÊ</span>
        <h2 id="beer-upsell-heading">Por só mais R$ 7, leve tudo do Completo</h2>
        <p className={styles.upsellDescription} id="beer-upsell-description">Você escolheu o Básico por R$ 10. Aproveite esta oportunidade para receber todas as receitas do Completo por R$ 17.</p>
        <div className={styles.upsellPrice}><span>De <s>R$ 27,00</s> por</span><strong>R$ 17,00</strong></div>
        <ul className={styles.upsellBenefits}>
          <li><Check size={18} strokeWidth={3} aria-hidden="true" /> Receita principal e passo a passo</li>
          <li><Check size={18} strokeWidth={3} aria-hidden="true" /> Vídeos rápidos das receitas</li>
          <li><Check size={18} strokeWidth={3} aria-hidden="true" /> Vídeos feitos por outras pessoas</li>
          <li><Check size={18} strokeWidth={3} aria-hidden="true" /> Receitas premium com variações de cor e sabor</li>
          <li><Check size={18} strokeWidth={3} aria-hidden="true" /> Receitas com frutas</li>
        </ul>
        <a className={`${styles.primaryButton} ${styles.upsellPrimary}`} href={upsellCheckout} onClick={tagCheckoutLink}><span>SIM, QUERO O COMPLETO POR R$ 17</span></a>
        <a className={styles.upsellBasic} href={basicCheckout} onClick={tagCheckoutLink}>Quero o de R$ 10 mesmo</a>
      </dialog>
    </>
  );
}

export function CompletePlanAction() {
  return <a className={`${styles.planAction} ${styles.featuredAction}`} href={completeCheckout} onClick={tagCheckoutLink}>Quero o Completo</a>;
}
