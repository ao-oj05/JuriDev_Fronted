import Link from "next/link";
import Logo from "@/components/Logo";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Sobre JuriDev", href: "#sobre-juridev" },
];

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="JuriDev — Inicio">
          <Logo />
        </Link>

        <nav className={styles.nav} aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link href="/login" className={styles.login}>
            Iniciar sesión
          </Link>
          <Link href="/registro" className={styles.register}>
            Registrarse
          </Link>
        </div>
      </div>
    </header>
  );
}
