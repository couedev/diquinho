import Image from "next/image";
import { AlertCircle, BadgeCheck, Building2, CalendarDays, FileCheck2, FileText, HandCoins, Smartphone, Truck } from "lucide-react";
import { Mascot } from "../../components/mascot";
import type { FactIcon, VisualGuide } from "../guides-data";
import styles from "./guides.module.css";

const factIcons = {
  check: BadgeCheck,
  alert: AlertCircle,
  calendar: CalendarDays,
  document: FileCheck2,
  money: HandCoins,
  phone: Smartphone,
  building: Building2,
  truck: Truck,
} satisfies Record<FactIcon, typeof FileText>;

export function GuideArtwork({ guide, preview = false }: { guide: VisualGuide; preview?: boolean }) {
  return (
    <div className={`${styles.artwork} ${preview ? styles.artworkPreview : ""}`} aria-hidden="true">
      {guide.scene && <Image src={`/cenarios/${guide.scene}.webp`} alt="" fill sizes={preview ? "120px" : "(max-width: 600px) 100vw, 560px"} className={styles.sceneImage} />}
      {guide.object && <Image src={`/independentes/${guide.object}.webp`} alt="" fill sizes={preview ? "120px" : "(max-width: 600px) 100vw, 560px"} className={styles.objectImage} />}
      {guide.character && <span className={styles.characterLayer}><Image src={`/personagens/${guide.character}.webp`} alt="" fill sizes={preview ? "100px" : "(max-width: 600px) 50vw, 280px"} className={styles.characterImage} /></span>}
    </div>
  );
}

export function GuidePoster({ guide }: { guide: VisualGuide }) {
  return (
    <article className={styles.poster} id="visual-guide" aria-labelledby="guide-title">
      <div className={styles.posterBadge}>MEI 2027 • MAPA {String(guide.number).padStart(2, "0")}</div>
      <h1 className={styles.posterTitle} id="guide-title">{guide.title}</h1>
      <p className={styles.posterQuestion}>{guide.question}</p>
      <p className={styles.posterAnswer}>{guide.answer}</p>
      <GuideArtwork guide={guide} />
      <div className={styles.factGrid}>
        {guide.facts.map((fact) => {
          const FactIcon = factIcons[fact.icon];
          return (
            <div className={styles.factCard} key={fact.title}>
              <FactIcon aria-hidden="true" />
              <h2>{fact.title}</h2>
              <strong>{fact.highlight}</strong>
              <p>{fact.detail}</p>
            </div>
          );
        })}
      </div>
      <p className={styles.takeaway}>{guide.takeaway}</p>
      <div className={styles.posterBrand}><span><Mascot /></span><b>Diquinho</b></div>
      <p className={styles.posterSource}>Fonte: {guide.source} • Revisado em 16/12/2026<br />Material educativo. Não substitui a orientação de um contador.</p>
    </article>
  );
}
