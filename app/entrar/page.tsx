import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Mascot } from "../components/mascot";
import { LoginForm } from "./login-form";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Entrar | Diquinho" };

export default function EntrarPage() {
  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <div className={styles.brand}><span className={styles.mascot}><Mascot /></span><span>diquinho<span className={styles.dot}>.</span></span></div>
        <h1>Acesse seu Diquinho</h1>
        <p>Digite o email usado na compra. Enviaremos um link para entrar no aplicativo.</p>
        <Suspense fallback={null}><LoginForm /></Suspense>
        <Link className={styles.back} href="/">Voltar para o início</Link>
      </section>
    </main>
  );
}
