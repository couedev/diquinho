import type { ReactNode } from "react";
import Link from "next/link";
import { Beer, BookOpen, Video } from "lucide-react";
import { InstallPrompt } from "./install-prompt";
import styles from "./page.module.css";

export function AppShell({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <div className={styles.screen} id={id}>
      <InstallPrompt />
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandIcon}><Beer size={24} strokeWidth={1.8} aria-hidden="true" /></span>
          <span>Cerveja de Pão<span className={styles.brandPeriod}>.</span></span>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
      <nav className={styles.navigation} aria-label="Navegação principal">
        <Link href="/aplicativo#inicio" className={styles.navItem}><Beer size={19} aria-hidden="true" /><span>Início</span></Link>
        <Link href="/aplicativo#receitas" className={styles.navItem}><BookOpen size={19} aria-hidden="true" /><span>Receitas</span></Link>
        <Link href="/aplicativo#videos" className={styles.navItem}><Video size={19} aria-hidden="true" /><span>Vídeos</span></Link>
      </nav>
    </div>
  );
}
