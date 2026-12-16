import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { GuideActions } from "../../components/guide-actions";
import { GuidePoster } from "../../components/guide-poster";
import { getGuide, guides } from "../../guides-data";
import styles from "../../components/guides.module.css";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  return { title: guide ? `${guide.title} | Guias Diquinho` : "Guia não encontrado | Diquinho", description: guide?.question };
}

export default async function VisualGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const guideIndex = guides.findIndex((item) => item.slug === guide.slug);
  const previousGuide = guides[guideIndex - 1];
  const nextGuide = guides[guideIndex + 1];

  return (
    <main className={styles.detailPage}>
      <header className={styles.detailHeader}>
        <Link href="/aplicativo/guias" className={styles.detailBack}><ArrowLeft size={20} /> Guias visuais</Link>
        <GuideActions slug={guide.slug} />
      </header>
      <div className={styles.posterStage}>
        <GuidePoster guide={guide} />
        <nav className={styles.guideNavigation} aria-label="Navegar entre os guias">
          {previousGuide ? (
            <Link
              href={`/aplicativo/guias/${previousGuide.slug}`}
              className={`${styles.guideNavButton} ${styles.guideNavPrevious}`}
              aria-label={`Mapa anterior: ${previousGuide.title}`}
              title={`Mapa anterior: ${previousGuide.title}`}
            >
              <ChevronLeft size={24} aria-hidden="true" />
            </Link>
          ) : (
            <button className={`${styles.guideNavButton} ${styles.guideNavPrevious}`} type="button" disabled aria-label="Não há mapa anterior">
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
          )}
          {nextGuide ? (
            <Link
              href={`/aplicativo/guias/${nextGuide.slug}`}
              className={`${styles.guideNavButton} ${styles.guideNavNext}`}
              aria-label={`Próximo mapa: ${nextGuide.title}`}
              title={`Próximo mapa: ${nextGuide.title}`}
            >
              <ChevronRight size={24} aria-hidden="true" />
            </Link>
          ) : (
            <button className={`${styles.guideNavButton} ${styles.guideNavNext}`} type="button" disabled aria-label="Não há próximo mapa">
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          )}
        </nav>
      </div>
      <a className={styles.sourceLink} href={guide.sourceUrl} target="_blank" rel="noreferrer">Consultar fonte oficial: {guide.source}</a>
    </main>
  );
}
