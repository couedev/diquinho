"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import styles from "./page.module.css";

export function LoginForm() {
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    try {
      const response = await fetch("/api/auth/magic-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setState(response.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <>
      {params.get("erro") === "link" && <p className={styles.notice}>Não foi possível validar este link. Solicite outro abaixo.</p>}
      {params.get("erro") === "conexao" && <p className={styles.notice}>Não foi possível conectar ao serviço de acesso. Tente novamente em instantes. Se continuar, solicite outro link.</p>}
      <form onSubmit={submit} className={styles.form}>
        <label htmlFor="email">Email usado na compra</label>
        <input id="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@exemplo.com" />
        <button type="submit" disabled={state === "loading"}>{state === "loading" ? "Enviando..." : "Receber link de acesso"}</button>
      </form>
      {state === "sent" && <p className={styles.success} role="status">Se houver uma compra ativa com esse email, o link chegará em instantes. Confira também o spam.</p>}
      {state === "error" && <p className={styles.notice} role="alert">Não foi possível enviar agora. Tente novamente em alguns minutos.</p>}
    </>
  );
}
