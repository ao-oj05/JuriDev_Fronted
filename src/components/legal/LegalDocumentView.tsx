import type { LegalDocument } from "@/lib/legal/documents";
import styles from "./LegalDocumentView.module.css";

export default function LegalDocumentView({ doc }: { doc: LegalDocument }) {
  return (
    <article className={styles.doc}>
      <header className={styles.header}>
        <p className={styles.meta}>
          Versión {doc.version} · Actualizado el {doc.updatedAt}
        </p>
        <p className={styles.responsibles}>{doc.responsibles}</p>
      </header>

      {doc.sections.map((section) => (
        <section key={section.heading} className={styles.section}>
          <h2 className={styles.heading}>{section.heading}</h2>

          {section.paragraphs?.map((p) => (
            <p key={p} className={styles.paragraph}>
              {p}
            </p>
          ))}

          {section.bullets && (
            <ul className={styles.list}>
              {section.bullets.map((item) => (
                <li key={item} className={styles.listItem}>
                  {item}
                </li>
              ))}
            </ul>
          )}

          {section.subsections?.map((sub) => (
            <div key={sub.subheading} className={styles.subsection}>
              <h3 className={styles.subheading}>{sub.subheading}</h3>
              {sub.paragraphs?.map((p) => (
                <p key={p} className={styles.paragraph}>
                  {p}
                </p>
              ))}
              {sub.bullets && (
                <ul className={styles.list}>
                  {sub.bullets.map((item) => (
                    <li key={item} className={styles.listItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      ))}
    </article>
  );
}
