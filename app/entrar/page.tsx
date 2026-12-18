import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Beer } from "lucide-react";
import { LoginForm } from "./login-form";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Entrar | Cerveja de Pão" };

export default function EntrarPage() {
  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <div className={styles.brand}><span className={styles.brandIcon}><Beer size={26} strokeWidth={1.8} aria-hidden="true" /></span><span>Cerveja de Pão<span className={styles.dot}>.</span></span></div>
        <span className={styles.eyebrow}>SUA ÁREA DE RECEITAS</span>
        <h1>Entre para ver suas receitas</h1>
        <p>Use o email da compra. Enviaremos um link para você acessar as receitas e os vídeos no aplicativo.</p>
        <Suspense fallback={null}><LoginForm /></Suspense>
        <Link className={styles.back} href="/cervejadepao">Voltar para a oferta</Link>
      </section>
    </main>
  );
}
