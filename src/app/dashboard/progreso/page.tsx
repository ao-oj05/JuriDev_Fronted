"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import DashboardShell from "../DashboardShell";
import { getBestScore } from "@/lib/mock/progress";
import { UNITS } from "@/lib/mock/data";
import styles from "./progreso.module.css";

function RingSmall({ pct }: { pct: number }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const dash = circ * (pct / 100);
  return (
    <div className={styles.ring}>
      <svg viewBox="0 0 100 100" width={100} height={100}>
        <circle cx={50} cy={50} r={r} fill="none" stroke="#eaf0f6" strokeWidth={9} />
        <circle
          cx={50} cy={50} r={r} fill="none"
          stroke="#f77003" strokeWidth={9}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
        />
      </svg>
      <div className={styles.ringText}>
        <span className={styles.ringValue}>{pct}%</span>
        <span className={styles.ringLabel}>completado</span>
      </div>
    </div>
  );
}

export default function ProgresoPage() {
  const [scores, setScores] = useState<Record<string, number>>({});
  const [openUnit, setOpenUnit] = useState<string | null>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const s: Record<string, number> = {};
    UNITS.forEach((u) => { s[u.id] = getBestScore(u.id); });
    setScores(s);
  }, []);

  const totalUnits = UNITS.length;
  const passedUnits = UNITS.filter((u) => (scores[u.id] ?? 0) >= u.passingScore).length;
  const globalPct = totalUnits === 0 ? 0 : Math.round((passedUnits / totalUnits) * 100);
  const avgScore = totalUnits === 0 ? 0 : Math.round(
    UNITS.reduce((sum, u) => sum + (scores[u.id] ?? 0), 0) / totalUnits
  );

  return (
    <DashboardShell>
      <p className={styles.eyebrow}>Tu avance</p>
      <h1 className={styles.title}>Tu progreso, con claridad.</h1>
      <p className={styles.subtitle}>
        Consulta tus mejores resultados y continúa exactamente donde lo dejaste.
      </p>

      {/* Summary row */}
      <div className={styles.summaryRow}>
        {/* Global progress card */}
        <div className={styles.card}>
          <div className={styles.globalRow}>
            <RingSmall pct={globalPct} />
            <div className={styles.globalInfo}>
              <p className={styles.globalBadge}>Progreso global</p>
              <p className={styles.globalTitle}>
                {passedUnits} de {totalUnits} unidades
              </p>
              <p className={styles.globalDesc}>
                Cada unidad aprobada demuestra que puedes aplicar los conceptos,
                no sólo recordarlos.
              </p>
            </div>
          </div>
        </div>

        {/* Stats card */}
        <div className={`${styles.card} ${styles.statsCard}`}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{passedUnits}</span>
            <span className={styles.statLabel}>aprobadas</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>{totalUnits}</span>
            <span className={styles.statLabel}>totales</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>{avgScore}%</span>
            <span className={styles.statLabel}>mejor resultado</span>
          </div>
        </div>
      </div>

      {/* Unit breakdown */}
      <div className={styles.sectionHeader}>
        <p className={styles.sectionLabel}>Resumen por unidad</p>
        <span className={styles.sectionHint}>
          Despliega una unidad para consultar su contenido.
        </span>
      </div>
      <h2 className={styles.sectionTitle}>Lo que has aprendido</h2>

      {UNITS.map((unit) => {
        const score = scores[unit.id] ?? 0;
        const passed = score >= unit.passingScore;
        const isOpen = openUnit === unit.id;
        const statusLabel = passed ? "Aprobada" : score > 0 ? "En progreso" : "En progreso";

        return (
          <div key={unit.id} className={styles.unitRow}>
            <div
              className={styles.unitRowHeader}
              onClick={() => setOpenUnit(isOpen ? null : unit.id)}
              role="button"
              aria-expanded={isOpen}
            >
              <span className={styles.unitNum}>
                {String(unit.number).padStart(2, "0")}
              </span>
              <div>
                <p className={styles.unitName}>{unit.title}</p>
                <p className={styles.unitStatus}>{statusLabel}</p>
              </div>
              <span className={styles.unitScore}>
                {score}%
                <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}>
                  ∨
                </span>
              </span>
            </div>

            {isOpen && (
              <div className={styles.unitDetail}>
                <div className={styles.detailSection}>
                  <p className={styles.detailLabel}>Resumen</p>
                  <p className={styles.detailDesc}>{unit.description}</p>
                  <p className={styles.detailLabel}>Al terminar esta unidad puedes:</p>
                  <ul className={styles.objectives}>
                    {unit.objectives.map((obj) => (
                      <li key={obj} className={styles.objective}>
                        <span className={styles.checkIcon}>✓</span> {obj}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.detailSection}>
                  <p className={styles.detailLabel}>Conceptos revisados</p>
                  <div className={styles.conceptsGrid}>
                    {unit.flashcards.map((card) => (
                      <span key={card.id} className={styles.conceptPill}>
                        {card.concept}
                      </span>
                    ))}
                  </div>
                </div>

                <p className={styles.bestResult}>Mejor resultado: {score}%</p>

                <Link
                  href={`/dashboard/unidad/${unit.id}`}
                  className={styles.continueLink}
                >
                  Continuar unidad
                </Link>
              </div>
            )}
          </div>
        );
      })}
    </DashboardShell>
  );
}
