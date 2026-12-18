"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Beer, BookOpen, Check, Clipboard, Download, Share2, Video, X } from "lucide-react";
import styles from "./install-prompt.module.css";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

type Platform = "android" | "ios-safari" | "ios-other" | null;
const dismissKey = "cerveja-pao-install-dismissed";

function getPlatform(): Platform {
  const navigator = window.navigator;
  const agent = navigator.userAgent.toLowerCase();
  const isIos = /iphone|ipad|ipod/.test(agent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  if (isIos) {
    return /safari/.test(agent) && !/chrome|crios|fxios|edgios|opr\//.test(agent)
      ? "ios-safari"
      : "ios-other";
  }

  return /android/.test(agent) ? "android" : null;
}

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
}

export function InstallPrompt() {
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [platform, setPlatform] = useState<Platform>(null);
  const [standalone, setStandalone] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [installError, setInstallError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(display-mode: standalone)");
    const frame = window.requestAnimationFrame(() => {
      setPlatform(getPlatform());
      setStandalone(isStandalone());
      setDismissed(window.sessionStorage.getItem(dismissKey) === "true");
    });

    function handleDisplayModeChange() {
      setStandalone(isStandalone());
    }

    function handleBeforeInstallPrompt(event: Event) {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    }

    function handleAppInstalled() {
      setStandalone(true);
      setDeferredPrompt(null);
    }

    media.addEventListener("change", handleDisplayModeChange);
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.cancelAnimationFrame(frame);
      media.removeEventListener("change", handleDisplayModeChange);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const dismiss = useCallback(() => {
    window.sessionStorage.setItem(dismissKey, "true");
    setDismissed(true);
  }, []);

  const visible = !standalone && !dismissed && platform !== null &&
    (platform !== "android" || deferredPrompt !== null);

  useEffect(() => {
    if (!visible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        dismiss();
      } else if (event.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dismiss, visible]);

  async function install() {
    if (!deferredPrompt) return;

    setInstalling(true);
    setInstallError(false);
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      if (choice.outcome === "dismissed") dismiss();
    } catch {
      setInstallError(true);
    } finally {
      setInstalling(false);
    }
  }

  async function copyLink() {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      const input = document.createElement("textarea");
      input.value = window.location.href;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      const success = document.execCommand("copy");
      input.remove();
      if (!success) {
        setCopyError(true);
        return;
      }
    }
    setCopied(true);
  }

  if (!visible) {
    return null;
  }

  const isIos = platform !== "android";

  return (
    <div className={styles.backdrop}>
      <section ref={dialogRef} className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="install-title" aria-describedby="install-description">
        <div className={styles.hero}>
          <div className={styles.heroTop}>
            <span className={styles.appIcon}><Beer size={26} strokeWidth={1.8} aria-hidden="true" /></span>
            <span className={styles.appName}>Cerveja de Pão<span>.</span></span>
            <button ref={closeRef} className={styles.close} type="button" onClick={dismiss} aria-label="Fechar aviso de instalação">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <span className={styles.eyebrow}>LEVE COM VOCÊ</span>
          <h2 id="install-title">Suas receitas na tela inicial do celular.</h2>
          <p id="install-description">Instale o aplicativo para abrir o passo a passo e os vídeos sempre que quiser.</p>
          <div className={styles.heroBenefits} aria-label="Conteúdo do aplicativo">
            <span><BookOpen size={15} aria-hidden="true" /> Receitas</span>
            <span><Video size={15} aria-hidden="true" /> Vídeos</span>
          </div>
        </div>

        <div className={styles.content}>
          {isIos ? (
            <>
              <p className={styles.instructionsTitle}>Instale em dois passos</p>
              {platform === "ios-other" && (
                <div className={styles.browserNotice}>
                  <p>Abra esta página no Safari para instalar o aplicativo.</p>
                  <button type="button" onClick={copyLink}>
                    {copied ? <Check size={16} aria-hidden="true" /> : <Clipboard size={16} aria-hidden="true" />}
                    {copied ? "Link copiado" : "Copiar link"}
                  </button>
                  {copyError && <span className={styles.error} role="alert">Não foi possível copiar o link.</span>}
                </div>
              )}
              <div className={styles.step}>
                <span className={styles.stepNumber}>01</span>
                <span className={styles.stepIcon}><Share2 size={19} aria-hidden="true" /></span>
                <p><strong>Toque em Compartilhar</strong><span>Use o botão de compartilhamento do Safari.</span></p>
              </div>
              <div className={styles.step}>
                <span className={styles.stepNumber}>02</span>
                <span className={styles.stepIcon}><Download size={19} aria-hidden="true" /></span>
                <p><strong>Adicione à Tela de Início</strong><span>Se aparecer “Abrir como App da Web”, deixe ativado. Depois toque em Adicionar.</span></p>
              </div>
              <button className={styles.primaryButton} type="button" onClick={dismiss}>Entendi</button>
            </>
          ) : (
            <>
              <p className={styles.androidCopy}>Adicione Cerveja de Pão à tela inicial do seu celular.</p>
              <button className={styles.primaryButton} type="button" onClick={install} disabled={installing}>
                <Download size={18} aria-hidden="true" />
                {installing ? "Abrindo instalação..." : "Instalar no celular"}
              </button>
              {installError && <p className={styles.error} role="alert">Não foi possível abrir a instalação. Tente novamente.</p>}
              <button className={styles.secondaryButton} type="button" onClick={dismiss}>Agora não</button>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
