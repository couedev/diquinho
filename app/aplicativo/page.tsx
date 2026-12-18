import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Mascot } from "../components/mascot";
import { InstallPrompt } from "./install-prompt";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Aplicativo | Diquinho",
  description: "Seu espaço para acompanhar o MEI de um jeito mais simples.",
  manifest: "/aplicativo.webmanifest",
};

type IconName =
  | "bell"
  | "calculator"
  | "book"
  | "calendar"
  | "download"
  | "news"
  | "home"
  | "chat"
  | "folder"
  | "person";

function Icon({ name, className }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
    calculator: <><rect x="4" y="2.5" width="16" height="19" rx="2" /><path d="M8 7h8M8 11h1m3 0h1m3 0h1M8 15h1m3 0h1m3 0h1M8 19h1m3 0h1m3 0h1" /></>,
    book: <><path d="M12 5c-2.5-1.8-5.5-2-9-1v15c3.5-1 6.5-.8 9 1 2.5-1.8 5.5-2 9-1V4c-3.5-1-6.5-.8-9 1Z" /><path d="M12 5v15" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" /></>,
    download: <><path d="M12 3v12m-4-4 4 4 4-4" /><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" /></>,
    news: <><rect x="5" y="3" width="15" height="18" rx="2" /><path d="M8 7h9M8 11h9M8 15h4m3 0h2M8 18h9M3 7v12a2 2 0 0 0 2 2" /></>,
    home: <><path d="m3 10 9-7 9 7M5 9v11h14V9M9 20v-7h6v7" /></>,
    chat: <path d="M20 11.5a8 8 0 0 1-8 8 8.7 8.7 0 0 1-3.5-.8L4 20l1.3-4.4A8 8 0 1 1 20 11.5Z" />,
    folder: <path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Zm0 5h18" />,
    person: <><circle cx="12" cy="7" r="3.5" /><path d="M5 21v-2a7 7 0 0 1 14 0v2" /></>,
  };

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const tools: { name: string; icon: IconName | "heart"; href?: string }[] = [
  { name: "Limite do MEI", icon: "calculator", href: "/aplicativo/limite" },
  { name: "Guias visuais", icon: "book", href: "/aplicativo/guias" },
  { name: "Calendário MEI", icon: "calendar", href: "/aplicativo/calendario" },
  { name: "Guias favoritos", icon: "heart", href: "/aplicativo/favoritos" },
];

const navigation: { name: string; icon: IconName | "heart"; href?: string; current?: boolean }[] = [
  { name: "Início", icon: "home", current: true },
  { name: "Diquinho", icon: "chat" },
  { name: "Favoritos", icon: "heart", href: "/aplicativo/favoritos" },
  { name: "Perfil", icon: "person" },
];

export default function AplicativoPage() {
  return (
    <div className={styles.screen}>
      <InstallPrompt />
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandMascot}><Mascot /></span>
          <span>diquinho<span className={styles.brandPeriod}>.</span></span>
        </div>
        <span className={styles.notification} aria-label="Notificações">
          <Icon name="bell" />
        </span>
      </header>

      <main className={styles.main}>
        <div className={styles.greeting}>
          <h1>Olá, empreendedor! <span aria-hidden="true">👋</span></h1>
          <p>Vamos deixar seu MEI mais simples?</p>
        </div>

        <section className={styles.conversation} aria-labelledby="conversation-title">
          <div className={styles.conversationCopy}>
            <h2 id="conversation-title">Converse com o<br />Diquinho</h2>
            <p>Tire suas dúvidas sobre o MEI a qualquer momento.</p>
          </div>
          <div className={styles.conversationMascot}><Mascot withShadow /></div>
          <span className={styles.conversationButton}>Iniciar conversa</span>
        </section>

        <section className={styles.tools} aria-labelledby="tools-title">
          <h2 id="tools-title">Suas ferramentas</h2>
          <div className={styles.toolGrid}>
            {tools.map((tool) => (
              tool.href ? (
                <Link className={styles.toolCard} href={tool.href} key={tool.name}>
                  {tool.icon === "heart" ? <Heart aria-hidden="true" /> : <Icon name={tool.icon} />}
                  <span>{tool.name}</span>
                </Link>
              ) : (
                <div className={styles.toolCard} key={tool.name}>
                  {tool.icon === "heart" ? <Heart aria-hidden="true" /> : <Icon name={tool.icon} />}
                  <span>{tool.name}</span>
                </div>
              )
            ))}
          </div>
        </section>

        <section className={styles.news} aria-labelledby="news-title">
          <h2 id="news-title"><Icon name="news" />Diquinho informa</h2>
          <p>Acompanhe as novidades e obrigações do seu MEI.</p>
        </section>
      </main>

      <nav className={styles.navigation} aria-label="Navegação principal">
        {navigation.map((item) => (
          item.href ? (
            <Link href={item.href} className={styles.navItem} key={item.name}>
              {item.icon === "heart" ? <Heart aria-hidden="true" /> : <Icon name={item.icon} />}<span>{item.name}</span>
            </Link>
          ) : (
            <span className={`${styles.navItem} ${item.current ? styles.navItemCurrent : ""}`} aria-current={item.current ? "page" : undefined} key={item.name}>
              {item.icon === "heart" ? <Heart aria-hidden="true" /> : <Icon name={item.icon} />}<span>{item.name}</span>
            </span>
          )
        ))}
      </nav>
    </div>
  );
}
