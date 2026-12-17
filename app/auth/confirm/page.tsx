import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Mascot } from "../../components/mascot";
import styles from "../../entrar/page.module.css";

export const metadata: Metadata = {
  title: "Confirmar acesso | Diquinho",
  robots: { index: false, follow: false },
};

type ConfirmParams = {
  token_hash?: string | string[];
  type?: string | string[];
};

async function ConfirmForm({ searchParams }: { searchParams: Promise<ConfirmParams> }) {
  const { token_hash: tokenHash, type } = await searchParams;

  if (typeof tokenHash !== "string" || !tokenHash || typeof type !== "string" || type !== "email") {
    return <p className={styles.notice}>Este link de acesso está incompleto. Solicite um novo link.</p>;
  }

  return (
    <form action="/auth/verify" method="post" className={styles.form}>
      <input type="hidden" name="token_hash" value={tokenHash} />
      <input type="hidden" name="type" value={type} />
      <button type="submit">Confirmar e entrar</button>
    </form>
  );
}

export default function ConfirmPage({ searchParams }: { searchParams: Promise<ConfirmParams> }) {
  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <div className={styles.brand}>
          <span className={styles.mascot}><Mascot /></span>
          <span>diquinho<span className={styles.dot}>.</span></span>
        </div>
        <h1>Confirme seu acesso</h1>
        <p>Clique no botão para entrar no aplicativo. O link do email só será usado agora.</p>
        <Suspense fallback={<p>Preparando seu acesso...</p>}>
          <ConfirmForm searchParams={searchParams} />
        </Suspense>
        <Link className={styles.back} href="/entrar">Solicitar outro link</Link>
      </section>
    </main>
  );
}
