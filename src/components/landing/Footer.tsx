import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <p className={styles.tagline}>
            Formación ética para ingeniería de software.
          </p>
        </div>

        <nav className={styles.links} aria-label="Información legal">
          <Link href="/aviso-de-privacidad" className={styles.link}>
            Aviso de Privacidad
          </Link>
          <Link href="/terminos-y-condiciones" className={styles.link}>
            Términos y Condiciones
          </Link>
        </nav>

        <p className={styles.copyright}>© 2026 JuriDev</p>
      </div>
    </footer>
  );
}
