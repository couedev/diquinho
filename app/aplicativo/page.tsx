import type { Metadata } from "next";
import { ArrowRight, Beer, BookOpen, Play, Video } from "lucide-react";
import { InstallPrompt } from "./install-prompt";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Cerveja de Pão | Aplicativo",
  description: "Seu espaço para acompanhar as receitas e os vídeos da bebida russa de pão.",
  manifest: "/aplicativo.webmanifest",
};

export default function AplicativoPage() {
  return (
    <div className={styles.screen} id="inicio">
      <InstallPrompt />

      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandIcon}><Beer size={24} strokeWidth={1.8} aria-hidden="true" /></span>
          <span>Cerveja de Pão<span className={styles.brandPeriod}>.</span></span>
        </div>
      </header>

      <main className={styles.main}>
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
            <article className={styles.contentCard}>
              <div className={styles.recipePlaceholder} role="img" aria-label="Espaço reservado para imagem da receita principal">✦</div>
              <div className={styles.cardCopy}>
                <span className={styles.cardTag}>RECEITA PRINCIPAL</span>
                <h3>Bebida russa de pão</h3>
                <p>Espaço para o preparo passo a passo.</p>
              </div>
            </article>
            <article className={styles.contentCard}>
              <div className={styles.recipePlaceholder} role="img" aria-label="Espaço reservado para imagem das receitas premium">✦</div>
              <div className={styles.cardCopy}>
                <span className={styles.cardTag}>PLANO COMPLETO</span>
                <h3>Receitas premium</h3>
                <p>Espaço para variações de cor e sabor.</p>
              </div>
            </article>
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
      </main>

      <nav className={styles.navigation} aria-label="Navegação principal">
        <a href="#inicio" className={styles.navItem}><Beer size={19} aria-hidden="true" /><span>Início</span></a>
        <a href="#receitas" className={styles.navItem}><BookOpen size={19} aria-hidden="true" /><span>Receitas</span></a>
        <a href="#videos" className={styles.navItem}><Video size={19} aria-hidden="true" /><span>Vídeos</span></a>
      </nav>
    </div>
  );
}
