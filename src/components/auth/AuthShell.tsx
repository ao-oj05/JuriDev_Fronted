import Link from "next/link";
import Logo from "@/components/Logo";
import styles from "./AuthShell.module.css";

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

/**
 * Marco compartido de las vistas de autenticación:
 * logo arriba, tarjeta centrada sobre fondo Niebla y pie de página.
 */
export default function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" aria-label="JuriDev — Inicio">
          <Logo />
        </Link>
      </header>

      <main className={styles.main}>
        <div className={styles.card}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
          {children}
        </div>
      </main>

      <footer className={styles.footer}>
        © 2026 JuriDev · Formación ética para ingeniería de software.
      </footer>
    </div>
  );
}
