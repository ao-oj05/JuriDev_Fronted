import Link from "next/link";
import Logo from "@/components/Logo";
import type { LegalDocument } from "@/lib/legal/documents";
import LegalDocumentView from "./LegalDocumentView";
import styles from "./LegalPageShell.module.css";

export default function LegalPageShell({ doc }: { doc: LegalDocument }) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Link href="/" aria-label="JuriDev — Inicio">
            <Logo />
          </Link>
          <nav className={styles.nav} aria-label="Navegación legal">
            <Link href="/aviso-de-privacidad" className={styles.navLink}>
              Aviso de Privacidad
            </Link>
            <Link href="/terminos-y-condiciones" className={styles.navLink}>
              Términos y Condiciones
            </Link>
            <Link href="/registro" className={styles.backBtn}>
              Volver al registro
            </Link>
          </nav>
        </div>
      </header>

      <main className={`container ${styles.main}`}>
        <div className={styles.card}>
          <h1 className={styles.title}>{doc.title}</h1>
          <LegalDocumentView doc={doc} />
        </div>
      </main>

      <footer className={styles.footer}>
        © 2026 JuriDev · Cumplimiento WCAG 2.1 Nivel AA · LFPDPPP
      </footer>
    </div>
  );
}
