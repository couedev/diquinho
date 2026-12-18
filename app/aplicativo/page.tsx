import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Apple, ArrowRight, Beer, BookOpen, Play, Sprout, Video } from "lucide-react";
import { AppShell } from "./app-shell";
import { kvassAppleRecipe, kvassBeetRecipe, kvassBerryRecipe, kvassClassicRecipe, kvassDarkRecipe } from "./receitas/recipe-data";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Cerveja de Pão | Aplicativo",
  description: "Seu espaço para acompanhar as receitas e os vídeos da bebida russa de pão.",
  manifest: "/aplicativo.webmanifest",
};

export default function AplicativoPage() {
  return (
    <AppShell id="inicio">
        <div className={styles.greeting}>
          <span className={styles.eyebrow}>SEU ESPAÇO DE RECEITAS</span>
          <h1>Que tal começar sua bebida russa de pão?</h1>
          <p>Encontre o preparo e acompanhe os vídeos em um só lugar.</p>
        </div>

        <section className={styles.feature} aria-labelledby="feature-heading">
          <span className={styles.featureIcon}><Beer size={30} aria-hidden="true" /></span>
          <span className={styles.featureLabel}>COMECE POR AQUI</span>
          <h2 id="feature-heading">Sua primeira receita começa com pão.</h2>
          <p>O passo a passo vai ficar à mão para você consultar enquanto prepara.</p>
          <a className={styles.featureButton} href="#receitas">Ver receitas <ArrowRight size={18} aria-hidden="true" /></a>
        </section>

        <section className={styles.contentSection} id="receitas" aria-labelledby="recipes-heading">
          <div className={styles.sectionHeading}>
            <span className={styles.sectionIcon}><BookOpen size={20} aria-hidden="true" /></span>
            <div>
              <span className={styles.sectionEyebrow}>FAÇA EM CASA</span>
              <h2 id="recipes-heading">Receitas</h2>
            </div>
          </div>
          <p className={styles.sectionIntro}>Escolha por onde começar e siga as etapas no seu ritmo.</p>
          <div className={styles.contentList}>
            <Link className={styles.contentCard} href={`/aplicativo/receitas/${kvassClassicRecipe.slug}`}>
              {kvassClassicRecipe.coverImage && <Image className={styles.recipeThumbnail} src={kvassClassicRecipe.coverImage.src} alt="" width={kvassClassicRecipe.coverImage.width} height={kvassClassicRecipe.coverImage.height} unoptimized />}
              <div className={styles.cardCopy}>
                <span className={styles.cardTag}>RECEITA PRINCIPAL</span>
                <h3>{kvassClassicRecipe.title}</h3>
                <p>Abrir passo a passo</p>
              </div>
            </Link>
            <h3 className={styles.groupHeading}>Receitas premium</h3>
            <Link className={styles.contentCard} href={`/aplicativo/receitas/${kvassDarkRecipe.slug}`}>
              <div className={`${styles.recipePlaceholder} ${styles.darkRecipeBadge}`} aria-hidden="true"><Beer size={28} /></div>
              <div className={styles.cardCopy}>
                <span className={styles.cardTag}>PLANO COMPLETO</span>
                <h4>{kvassDarkRecipe.title}</h4>
                <p>Abrir passo a passo</p>
              </div>
            </Link>
            <h3 className={styles.groupHeading}>Receitas com frutas e legumes</h3>
            {[kvassAppleRecipe, kvassBerryRecipe, kvassBeetRecipe].map((recipe) => (
              <Link className={styles.contentCard} href={`/aplicativo/receitas/${recipe.slug}`} key={recipe.slug}>
                <div className={`${styles.recipePlaceholder} ${recipe.slug === kvassBeetRecipe.slug ? styles.beetRecipeBadge : styles.fruitRecipeBadge}`} aria-hidden="true">{recipe.label === "LEGUMES" ? <Sprout size={28} /> : <Apple size={28} />}</div>
                <div className={styles.cardCopy}>
                  <span className={styles.cardTag}>PLANO COMPLETO · {recipe.label}</span>
                  <h4>{recipe.title}</h4>
                  <p>Abrir passo a passo</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.contentSection} id="videos" aria-labelledby="videos-heading">
          <div className={styles.sectionHeading}>
            <span className={styles.sectionIcon}><Video size={20} aria-hidden="true" /></span>
            <div>
              <span className={styles.sectionEyebrow}>ASSISTA E EXPERIMENTE</span>
              <h2 id="videos-heading">Vídeos</h2>
            </div>
          </div>
          <p className={styles.sectionIntro}>Aqui você vai encontrar vídeos rápidos das receitas e resultados de outras pessoas.</p>
          <div className={styles.videoGrid}>
            <article className={styles.videoCard}>
              <div className={styles.videoPlaceholder} role="img" aria-label="Espaço reservado para vídeos rápidos das receitas"><Play size={28} fill="currentColor" aria-hidden="true" /></div>
              <span className={styles.cardTag}>PLANO COMPLETO</span>
              <h3>Vídeos rápidos</h3>
              <p>O preparo explicado em vídeo.</p>
            </article>
            <article className={styles.videoCard}>
              <div className={styles.videoPlaceholder} role="img" aria-label="Espaço reservado para vídeos de outras pessoas"><Play size={28} fill="currentColor" aria-hidden="true" /></div>
              <span className={styles.cardTag}>PLANO COMPLETO</span>
              <h3>Feito por outras pessoas</h3>
              <p>Veja como ficaram as receitas.</p>
            </article>
          </div>
        </section>
    </AppShell>
  );
}
