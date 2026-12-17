import "../shinne.css";
import styles from "./page.module.css";

const mapSlots = [1, 2, 3, 4];

export default function OfertaPage() {
  return (
    <main className={styles.offer}>
      <h1>O que muda para o MEI em 2027? Veja em 60+ mapas visuais.</h1>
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

        <div className={styles.featureList}>
          <article className={styles.feature}>
            <div className={styles.featureCopy}>
              <p className={styles.featureLabel}>Calculadora Limite do MEI</p>
              <h3>Quanto ainda posso faturar este ano?</h3>
              <p>
                Tá pensando em fechar mais uma venda? Veja quanto ainda cabe no seu limite anual. Informe o total do ano ou preencha mês a mês e simule uma venda sem mexer no faturamento que você já registrou.
              </p>
              <span className={styles.featureBadge}>No plano Completo</span>
            </div>
            <div
              className={styles.phonePlaceholder}
              role="img"
              aria-label="Espaço reservado para print da calculadora com uma venda simulada"
            >
              <span>Print da calculadora<br />com venda simulada</span>
            </div>
          </article>

          <article className={styles.feature}>
            <div className={styles.featureCopy}>
              <p className={styles.featureLabel}>Calendário MEI</p>
              <h3>Quando vence meu próximo DAS?</h3>
              <p>
                Abra o calendário e veja de cara a data do próximo pagamento e a qual mês a guia se refere.
              </p>
            </div>
            <div
              className={styles.phonePlaceholder}
              role="img"
              aria-label="Espaço reservado para print do calendário com o próximo vencimento em destaque"
            >
              <span>Print do calendário<br />com próximo vencimento</span>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.pricingSection} aria-labelledby="pricing-heading">
        <h2 id="pricing-heading">Escolha seu plano</h2>
        <div className={styles.planGrid}>
          <article className={styles.planCard}>
            <h3>Básico</h3>
            <p>Consulte os guias visuais do Diquinho direto no celular.</p>
            <div className={styles.priceSpace} aria-hidden="true" />
            <span className={styles.planAction}>Quero o Básico</span>
            <p className={styles.planAccess}>Acesso vitalício</p>
          </article>

          <article className={`${styles.planCard} ${styles.planCardFeatured}`}>
            <h3>Completo</h3>
            <p>
              Consulte os guias pelo celular, baixe os materiais disponíveis pra imprimir e acompanhe quanto ainda pode faturar com a calculadora Limite do MEI.
            </p>
            <div className={styles.priceSpace} aria-hidden="true" />
            <span className={`${styles.planAction} ${styles.planActionFeatured} shine-button`}>
              <span className="shine-button__text">Quero o Completo</span>
            </span>
            <p className={styles.planAccess}>Acesso vitalício</p>
          </article>
        </div>
      </section>

      <section className={styles.guaranteeSection} aria-labelledby="guarantee-heading">
        <h2 id="guarantee-heading">15 dias pra conhecer o Diquinho</h2>
        <p>Se o Diquinho não fizer sentido pra você, pode pedir o reembolso em até 15 dias após a compra.</p>
      </section>

      <section className={styles.faqSection} aria-labelledby="faq-heading">
        <h2 id="faq-heading">Perguntas frequentes</h2>
        <div className={styles.faqList}>
          <div className={styles.faqItem}>
            <h3>Posso usar pelo celular?</h3>
            <p>Sim. Os guias foram feitos pra consultar direto no celular.</p>
          </div>
          <div className={styles.faqItem}>
            <h3>Posso imprimir os guias?</h3>
            <p>No plano Completo, você pode baixar os materiais disponíveis pra imprimir.</p>
          </div>
          <div className={styles.faqItem}>
            <h3>Como funciona a calculadora?</h3>
            <p>Você informa o faturamento do ano ou preenche mês a mês. A calculadora mostra quanto ainda cabe no seu limite e permite simular uma venda sem alterar o total registrado.</p>
          </div>
          <div className={styles.faqItem}>
            <h3>O Diquinho substitui um contador?</h3>
            <p>Não. É um material educativo pra ajudar você a entender as regras e saber o que conferir no seu caso.</p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <strong>Diquinho para MEI</strong>
        <div className={styles.footerItems}>
          <span>Suporte</span>
          <span>Termos de uso</span>
          <span>Política de privacidade</span>
        </div>
      </footer>
    </main>
  );
}
