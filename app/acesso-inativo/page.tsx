import type { Metadata } from "next";
import Link from "next/link";
import { Mascot } from "../components/mascot";
import styles from "../entrar/page.module.css";

export const metadata: Metadata = { title: "Acesso não encontrado | Diquinho" };

export default function AcessoInativoPage() {
  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <div className={styles.brand}><span className={styles.mascot}><Mascot /></span><span>diquinho<span className={styles.dot}>.</span></span></div>
        <h1>Acesso não encontrado</h1>
        <p>Não encontramos uma compra ativa para o email desta sessão. Use o mesmo email informado no checkout ou entre em contato com o suporte da compra.</p>
        <Link className={styles.back} href="/entrar">Solicitar outro link</Link>
      </section>
    </main>
  );
}
