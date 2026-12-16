"use client";

import { FileDown, Heart } from "lucide-react";
import { toggleFavoriteGuide, useFavoriteGuides } from "./favorite-guides";
import styles from "./guides.module.css";

export function GuideActions({ slug }: { slug: string }) {
  const favorites = useFavoriteGuides();
  const isFavorite = favorites.includes(slug);

  return (
    <div className={styles.actions}>
      <button
        className={`${styles.iconButton} ${isFavorite ? styles.iconButtonActive : ""}`}
        type="button"
        onClick={() => toggleFavoriteGuide(slug)}
        aria-label={isFavorite ? "Remover dos guias favoritos" : "Adicionar aos guias favoritos"}
        aria-pressed={isFavorite}
        title={isFavorite ? "Remover dos favoritos" : "Favoritar guia"}
      >
        <Heart size={20} fill={isFavorite ? "currentColor" : "none"} />
      </button>
      <button
        className={styles.iconButton}
        type="button"
        onClick={() => window.print()}
        aria-label="Salvar guia em PDF"
        title="Salvar guia em PDF"
      >
        <FileDown size={20} />
      </button>
    </div>
  );
}
