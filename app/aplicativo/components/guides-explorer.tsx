"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Heart, Search } from "lucide-react";
import { guides, type GuideCategory } from "../guides-data";
import { GuideArtwork } from "./guide-poster";
import { useFavoriteGuides } from "./favorite-guides";
import styles from "./guides.module.css";

const categories: GuideCategory[] = ["MEI em 2027", "Nota fiscal", "DAS e dívidas", "Faturamento e limite", "Declaração anual e organização", "Abrir, mudar ou fechar o MEI", "Funcionários e Previdência"];

export function GuidesExplorer({ onlyFavorites = false }: { onlyFavorites?: boolean }) {
  const [query, setQuery] = useState("");
  const favorites = useFavoriteGuides();
  const matching = guides.filter((guide) => {
    if (onlyFavorites && !favorites.includes(guide.slug)) return false;
    return `${guide.title} ${guide.question}`.toLocaleLowerCase("pt-BR").includes(query.toLocaleLowerCase("pt-BR"));
  });

  return (
    <main className={styles.explorer}>
      <header className={styles.explorerHeader}>
        <Link href="/aplicativo" className={styles.backLink} aria-label="Voltar ao aplicativo"><ArrowLeft size={20} /></Link>
        <span className={styles.explorerKicker}>DIQUINHO • MEI 2027</span>
        <Link href={onlyFavorites ? "/aplicativo/guias" : "/aplicativo/favoritos"} className={styles.headerHeart} aria-label={onlyFavorites ? "Ver todos os guias" : "Ver guias favoritos"}><Heart size={21} fill={onlyFavorites ? "currentColor" : "none"} /></Link>
      </header>
      <div className={styles.explorerIntro}>
        <span className={styles.sectionPill}>{onlyFavorites ? "Sua coleção" : "Aprenda no seu ritmo"}</span>
        <h1>{onlyFavorites ? "Guias favoritos" : "Guias visuais"}</h1>
        <p>{onlyFavorites ? "Os mapas que você salvou para consultar quando precisar." : "Respostas simples e ilustradas para as dúvidas do MEI em 2027."}</p>
      </div>
      <label className={styles.searchField}>
        <Search size={18} aria-hidden="true" />
        <span className={styles.visuallyHidden}>Buscar guia</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar um tema" />
      </label>
      {matching.length === 0 ? (
        <div className={styles.emptyState}>
          <Heart size={28} aria-hidden="true" />
          <h2>{onlyFavorites && !query ? "Nenhum guia favorito ainda" : "Nenhum guia encontrado"}</h2>
          <p>{onlyFavorites && !query ? "Toque no coração de um mapa para guardá-lo aqui." : "Tente buscar por outro termo."}</p>
          {onlyFavorites && <Link href="/aplicativo/guias">Explorar guias <ArrowRight size={16} /></Link>}
        </div>
      ) : (
        categories.map((category) => {
          const categoryGuides = matching.filter((guide) => guide.category === category);
          if (categoryGuides.length === 0) return null;
          return (
            <section className={styles.category} key={category} aria-label={category}>
              <div className={styles.categoryHeading}><h2>{category}</h2><span>{categoryGuides.length} {categoryGuides.length === 1 ? "mapa" : "mapas"}</span></div>
              <div className={styles.guideList}>
                {categoryGuides.map((guide) => (
                  <Link href={`/aplicativo/guias/${guide.slug}`} className={styles.guideListCard} key={guide.slug}>
                    <span className={styles.guideListArtwork}><GuideArtwork guide={guide} preview /></span>
                    <span className={styles.guideListCopy}>
                      <span className={styles.guideNumber}>MAPA {String(guide.number).padStart(2, "0")}{guide.featured && <span className={styles.featuredStar}> ★</span>}</span>
                      <strong>{guide.title}</strong>
                      <small>{guide.question}</small>
                    </span>
                    <ArrowRight className={styles.guideArrow} size={18} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          );
        })
      )}
    </main>
  );
}
