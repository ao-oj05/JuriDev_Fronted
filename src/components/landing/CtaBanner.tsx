import Link from "next/link";
import { OwlIcon } from "@/components/Logo";
import styles from "./CtaBanner.module.css";

export default function CtaBanner() {
  return (
    <section id="sobre-juridev" className={styles.banner}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <span className={styles.iconBox}>
            <OwlIcon className={styles.owl} />
          </span>
          <div>
            <p className={styles.eyebrow}>Tu próxima decisión cuenta</p>
            <h2 className={styles.title}>
              Construye una carrera
              <br />
              de la que te sientas orgullosa.
            </h2>
          </div>
        </div>

        <Link href="/registro" className={styles.cta}>
          Crear cuenta gratis <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
