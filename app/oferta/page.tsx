import "../shinne.css";
import styles from "./page.module.css";

const mapSlots = [1, 2, 3, 4];

export default function OfertaPage() {
  return (
    <main className={styles.offer}>
      <h1>O que muda para o MEI em 2027? Veja em 50+ mapas visuais.</h1>
      <p className={styles.subtitle}>
        Dentro do app pra <b>consultar quando quiser.</b>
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

      <button className={`${styles.button} shine-button`} type="button">
        <span className="shine-button__text">QUERO ME ATUALIZAR</span>
      </button>

      <section className={styles.mapsSection} aria-labelledby="maps-heading">
        <h2 id="maps-heading">DÚVIDAS DE MEI EXPLICADAS DE FORMA SIMPLES E VISUAL</h2>
        <p>Veja alguns dos mapas que você vai encontrar no App Doquinho.</p>

        <div className={styles.mapViewport}>
          <div className={styles.mapTrack}>
            {[false, true].map((duplicate) => (
              <ul className={styles.mapSet} aria-hidden={duplicate} key={String(duplicate)}>
                {mapSlots.map((number) => (
                  <li className={styles.mapCard} key={number}>
                    <span className={styles.mapCardNumber}>MAPA {String(number).padStart(2, "0")}</span>
                    <span className={styles.mapPlaceholder}>
                      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
                        <rect x="5" y="8" width="38" height="32" rx="4" />
                        <circle cx="17" cy="19" r="3" />
                        <path d="m9 34 11-10 7 6 6-5 6 9" />
                      </svg>
                      Imagem do mapa {String(number).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.receiveSection} aria-labelledby="receive-heading">
        <h2 id="receive-heading">VEJA O QUE VOCÊ VAI RECEBER NO DOQUINHO</h2>
        <p className={styles.receiveLead}>Mais de 50 mapas visuais para consultar no app quando quiser!</p>
        <p className={styles.receiveDetails}>
          Pesquise por <strong>DAS</strong>, <strong>nota fiscal</strong> e <strong>prazos</strong>. Tudo atualizado para 2027.
        </p>

        <div className={styles.receiveImage} role="img" aria-label="Espaço reservado para uma imagem dos mapas no aplicativo">
          <svg className={styles.mediaIcon} aria-hidden="true" fill="none" viewBox="0 0 64 64">
            <rect x="8" y="12" width="48" height="40" rx="6" />
            <circle cx="23" cy="26" r="4" />
            <path d="m12 45 13-13 10 9 8-7 9 10" />
          </svg>
          <span>Espaço para imagem dos mapas</span>
        </div>
      </section>
    </main>
  );
}
