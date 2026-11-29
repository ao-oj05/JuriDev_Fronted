import styles from "./PrinciplesBar.module.css";

const PRINCIPLES = [
  "Principios deontológicos",
  "Propiedad intelectual",
  "Privacidad y datos",
  "Responsabilidad profesional",
];

export default function PrinciplesBar() {
  return (
    <section className={styles.bar} aria-label="Temas de la plataforma">
      <ul className={`container ${styles.list}`}>
        {PRINCIPLES.map((principle, index) => (
          <li key={principle} className={styles.item}>
            <span className={styles.label}>{principle}</span>
            {index < PRINCIPLES.length - 1 && (
              <span className={styles.dot} aria-hidden="true" />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
