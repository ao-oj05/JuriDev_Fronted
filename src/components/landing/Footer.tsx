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

        <p className={styles.copyright}>© 2026 JuriDev</p>
      </div>
    </footer>
  );
}
