import Link from "next/link";
import { OwlIcon } from "@/components/Logo";
import styles from "./Hero.module.css";

const AVATARS = [
  { initials: "AD", tone: "orange" },
  { initials: "ML", tone: "navy" },
  { initials: "CR", tone: "steel" },
] as const;

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        {/* ---------- Contenido ---------- */}
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <span className={styles.dash} aria-hidden="true" />
            Ética para quienes construyen el futuro
          </p>

          <h1 className={styles.title}>
            Desarrolla software.
            <span className={styles.titleAccent}> Decide con ética.</span>
          </h1>

          <p className={styles.lead}>
            Comprende los códigos éticos de la ingeniería de software con
            experiencias breves, claras e interactivas.
          </p>

          <div className={styles.actions}>
            <Link href="/registro" className={styles.primaryCta}>
              Empieza a aprender <span aria-hidden="true">→</span>
            </Link>
            <a href="#como-funciona" className={styles.secondaryCta}>
              Descubre cómo funciona
            </a>
          </div>

          <div className={styles.socialProof}>
            <div className={styles.avatars} aria-hidden="true">
              {AVATARS.map((avatar) => (
                <span
                  key={avatar.initials}
                  className={`${styles.avatar} ${styles[avatar.tone]}`}
                >
                  {avatar.initials}
                </span>
              ))}
            </div>
            <div>
              <p className={styles.proofTitle}>Aprende con propósito</p>
              <p className={styles.proofText}>
                Diseñado para estudiantes de software
              </p>
            </div>
          </div>
        </div>

        {/* ---------- Visual ---------- */}
        <div className={styles.visual}>
          <span className={styles.ring} aria-hidden="true" />
          <div className={styles.disc}>
            <OwlIcon className={styles.owl} />
          </div>

          <div className={styles.scoreBadge}>
            <strong className={styles.scoreValue}>80%</strong>
            <span className={styles.scoreLabel}>Meta aprobatoria</span>
          </div>

          <div className={styles.paceBadge}>
            <span className={styles.check} aria-hidden="true">
              ✓
            </span>
            Aprende a tu ritmo
          </div>
        </div>
      </div>
    </section>
  );
}
