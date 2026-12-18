import type { Metadata } from "next";
import { Check, Gift, ShieldCheck, Sparkles } from "lucide-react";
import { Comments, Faq, MediaCarousel } from "./interactive";
import { BasicPlanAction, CompletePlanAction } from "./checkout-actions";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Cerveja Russa de Pão | Faça em casa",
  description: "Aprenda a preparar uma bebida russa de pão com um passo a passo simples e ingredientes fáceis de encontrar.",
};

const basicBenefits = [
  "Receita principal da bebida russa de pão",
  "Passo a passo simples para começar hoje",
  "Lista de ingredientes e modo de preparo",
  "Acesso ao material pelo celular",
];

const completeBenefits = [
  ...basicBenefits,
  "Vídeos rápidos das receitas",
  "Vídeos feitos por outras pessoas",
  "Receitas premium para variar cor e sabor",
  "Receitas com frutas para criar novos sabores",
  "Opções para criar uma bebida mais escura",
  "Mais ideias para servir aos amigos e à família",
];

function PlanBenefits({ items }: { items: string[] }) {
  return (
    <ul className={styles.planBenefits}>
      {items.map((item) => (
        <li key={item}><Check size={18} strokeWidth={3} aria-hidden="true" /><span>{item}</span></li>
      ))}
    </ul>
  );
}

export default function CervejaDePaoPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.hero}>
          <span className={styles.eyebrow}>UMA SURPRESA PARA AS FESTAS</span>
          <h1>Surpreenda seus amigos neste fim de ano com uma bebida russa feita de pão.</h1>
          <p className={styles.heroSubtitle}>Leve algo diferente para a mesa: uma receita feita por você que vai render conversa e conquistar todo mundo na festa.</p>
          <div className={`${styles.mediaPlaceholder} ${styles.heroPlaceholder}`} role="img" aria-label="Espaço reservado para uma imagem horizontal da bebida russa de pão">
            <span className={styles.placeholderIcon} aria-hidden="true">✦</span>
            <strong>Imagem principal</strong>
            <span>Espaço para foto horizontal</span>
          </div>
          <a className={styles.primaryButton} href="#planos"><span>QUERO APRENDER A FAZER</span></a>
          <p className={styles.heroNote}>Uma receita diferente para fazer em casa.</p>
        </header>

        <section className={styles.section} aria-labelledby="intro-heading">
          <span className={styles.sectionLabel}>SIMPLES, DIFERENTE E FEITA POR VOCÊ</span>
          <h2 id="intro-heading">Neste fim de ano, surpreenda com uma bebida russa feita com pão.</h2>
          <p className={styles.sectionLead}>Você pode começar com ingredientes comuns, que talvez já tenha em casa, e seguir um preparo explicado passo a passo.</p>
          <div className={styles.comparison}>
            <article className={`${styles.comparisonCard} ${styles.traditionalCard}`}>
              <span className={styles.comparisonTag}>CERVEJA TRADICIONAL</span>
              <h3>Um começo mais complicado</h3>
              <p>O preparo costuma pedir equipamentos específicos, malte e ingredientes que nem sempre são fáceis de encontrar.</p>
            </article>
            <article className={`${styles.comparisonCard} ${styles.russianCard}`}>
              <span className={styles.comparisonTag}>BEBIDA RUSSA DE PÃO</span>
              <h3>Comece com o que você tem</h3>
              <p>Com pão e ingredientes acessíveis, você pode dar o primeiro passo hoje mesmo, sem precisar de um kit de cervejaria.</p>
            </article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="preview-heading">
          <span className={styles.sectionLabel}>UMA OLHADA NO MATERIAL</span>
          <h2 id="preview-heading">Veja exemplos do que você vai receber</h2>
          <p className={styles.sectionLead}>Aqui entrarão as imagens das páginas da receita e do passo a passo.</p>
          <MediaCarousel label="Exemplos do material" kind="material" count={4} />
        </section>

        <section className={styles.imagineSection} aria-labelledby="imagine-heading">
          <Sparkles className={styles.imagineIcon} size={30} aria-hidden="true" />
          <span className={styles.sectionLabel}>IMAGINE A CENA</span>
          <h2 id="imagine-heading">“Foi você que fez?”</h2>
          <p>Você chega com uma bebida russa de pão preparada por você, serve o primeiro copo e conta como fez. Em poucos minutos, amigos e família estão curiosos para provar e a sua receita vira assunto da noite.</p>
        </section>

        <section className={styles.section} aria-labelledby="results-heading">
          <span className={styles.sectionLabel}>APRENDA VENDO</span>
          <h2 id="results-heading">No Completo, você também recebe vídeos rápidos das receitas</h2>
          <p className={styles.sectionLead}>Acompanhe cada preparo de um jeito simples e veja como ficaram as receitas feitas por outras pessoas.</p>
          <MediaCarousel label="Vídeos rápidos das receitas" kind="recipeVideo" count={4} />
        </section>

        <section className={styles.section} aria-labelledby="fruit-heading">
          <span className={styles.sectionLabel}>MAIS SABORES NO COMPLETO</span>
          <h2 id="fruit-heading">Cervejas com frutas para surpreender ainda mais</h2>
          <p className={styles.sectionLead}>Explore receitas com frutas e imagine novas versões para servir aos amigos e à família. Aqui entrarão as fotos de cada preparo.</p>
          <MediaCarousel label="Receitas de cervejas com frutas" kind="fruit" count={4} />
        </section>

        <section className={styles.receiveSection} aria-labelledby="receive-heading">
          <span className={styles.sectionLabel}>TUDO EXPLICADO</span>
          <h2 id="receive-heading">O que você vai receber</h2>
          <p>Um guia direto ao ponto para começar ainda hoje. Basta acompanhar cada etapa, do que separar até a hora de servir, com instruções fáceis de seguir.</p>
          <div className={styles.receiveHighlights}>
            <span><Check size={18} aria-hidden="true" /> Passo a passo claro</span>
            <span><Check size={18} aria-hidden="true" /> Ingredientes acessíveis</span>
            <span><Check size={18} aria-hidden="true" /> Comece em casa</span>
          </div>
        </section>

        <section className={styles.bonusSection} aria-labelledby="bonus-heading">
          <div className={styles.bonusBadge}><Gift size={22} aria-hidden="true" /> BÔNUS ESPECIAL</div>
          <h2 id="bonus-heading">Compre nos próximos 10 minutos e ganhe receitas premium grátis</h2>
          <p>Aprenda outras variações, inclusive opções para deixar a bebida com uma cor mais escura e criar novos sabores para servir.</p>
          <div className={`${styles.mediaPlaceholder} ${styles.bonusPlaceholder}`} role="img" aria-label="Espaço reservado para uma imagem vertical das receitas premium">
            <span className={styles.placeholderIcon} aria-hidden="true">✦</span>
            <strong>Imagem do bônus</strong>
            <span>Espaço para foto vertical</span>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="videos-heading">
          <span className={styles.sectionLabel}>RECEITAS FEITAS EM CASA</span>
          <h2 id="videos-heading">No Completo, veja outras pessoas colocando a receita em prática</h2>
          <p className={styles.sectionLead}>Este espaço será para vídeos de quem preparou a bebida em casa e mostrou o resultado.</p>
          <MediaCarousel label="Vídeos de receitas preparadas por outras pessoas" kind="communityVideo" count={4} />
        </section>

        <section className={styles.pricingSection} id="planos" aria-labelledby="pricing-heading">
          <span className={styles.sectionLabel}>ESCOLHA COMO QUER COMEÇAR</span>
          <h2 id="pricing-heading">Escolha seu plano</h2>
          <div className={styles.planGrid}>
            <article className={styles.planCard}>
              <h3>Básico</h3>
              <p className={styles.planDescription}>A receita principal para preparar sua bebida russa de pão.</p>
              <PlanBenefits items={basicBenefits} />
              <p className={styles.planPrice}>R$ 10,00</p>
              <BasicPlanAction />
              <p className={styles.planAccess}>Acesso vitalício</p>
            </article>
            <article className={`${styles.planCard} ${styles.featuredPlan}`}>
              <span className={styles.featuredTag}>MAIS VENDIDO</span>
              <h3>Completo</h3>
              <p className={styles.planDescription}>A receita principal e variações premium para experimentar.</p>
              <PlanBenefits items={completeBenefits} />
              <p className={styles.planPrice}>R$ 27,00</p>
              <CompletePlanAction />
              <p className={styles.planAccess}>Acesso vitalício</p>
            </article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="comments-heading">
          <span className={styles.sectionLabel}>ESPAÇO PARA A COMUNIDADE</span>
          <h2 id="comments-heading">Comentários</h2>
          <p className={styles.sectionLead}>Área de exemplo para inserir fotos e comentários reais depois.</p>
          <Comments />
        </section>

        <section className={styles.guaranteeSection} aria-labelledby="guarantee-heading">
          <div className={styles.guaranteeIcon}><ShieldCheck size={62} strokeWidth={1.6} aria-hidden="true" /></div>
          <div>
            <span className={styles.sectionLabel}>COMPRA COM TRANQUILIDADE</span>
            <h2 id="guarantee-heading">Você tem <span>15 dias de garantia</span></h2>
            <p>Conheça o material com calma. Se ele não fizer sentido para você, solicite o reembolso dentro de 15 dias após a compra.</p>
          </div>
        </section>

        <section className={styles.faqSection} aria-labelledby="faq-heading">
          <h2 id="faq-heading">Perguntas frequentes</h2>
          <Faq />
        </section>
      </div>
    </main>
  );
}
