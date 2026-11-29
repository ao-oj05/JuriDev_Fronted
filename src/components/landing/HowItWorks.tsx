import styles from "./HowItWorks.module.css";

const STEPS = [
  {
    number: "01",
    title: "Explora",
    description:
      "Descubre conceptos clave con tarjetas breves y ejemplos cotidianos.",
    icon: (
      <path
        d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    number: "02",
    title: "Reflexiona",
    description:
      "Resuelve situaciones que ponen a prueba tu criterio, no solo tu memoria.",
    icon: (
      <path
        d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.6c.7.6 1.3 1.5 1.5 2.4h4.6c.2-.9.8-1.8 1.5-2.4A6 6 0 0 0 12 3Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    number: "03",
    title: "Avanza",
    description:
      "Mide tu progreso y desbloquea nuevas unidades al dominar cada tema.",
    icon: (
      <path
        d="M3 17l6-6 4 4 8-8M14 7h7v7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className={styles.section}>
      <div className="container">
        {/* Ancla para el enlace «Beneficios» del menú */}
        <span id="beneficios" className={styles.anchor} aria-hidden="true" />

        <header className={styles.header}>
          <p className={styles.eyebrow}>Aprender ética puede ser diferente</p>
          <h2 className={styles.title}>
            Menos memorización.
            <span className={styles.titleAccent}> Más criterio profesional.</span>
          </h2>
          <p className={styles.lead}>
            JuriDev te acompaña en una ruta clara para transformar conceptos
            complejos en decisiones que podrás aplicar en tu carrera.
          </p>
        </header>

        <ol className={styles.grid}>
          {STEPS.map((step) => (
            <li key={step.number} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.iconBox}>
                  <svg
                    className={styles.icon}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    {step.icon}
                  </svg>
                </span>
                <span className={styles.number}>{step.number}</span>
              </div>
              <h3 className={styles.cardTitle}>{step.title}</h3>
              <p className={styles.cardDescription}>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
