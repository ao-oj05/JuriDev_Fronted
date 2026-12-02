"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import DashboardShell from "../DashboardShell";
import {
  getBestScoresSnapshot,
  getServerBestScoresSnapshot,
  mergeLocalUnitProgress,
  parseBestScoresSnapshot,
  subscribeBestScores,
} from "@/lib/mock/progress";
import { UNITS } from "@/lib/mock/data";
import { getDashboard } from "@/lib/api";
import type { DashboardData } from "@/lib/api";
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
  const bestScoresSnapshot = useSyncExternalStore(
    subscribeBestScores,
    getBestScoresSnapshot,
    getServerBestScoresSnapshot
  );
  const scores = parseBestScoresSnapshot(bestScoresSnapshot);
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [openUnit, setOpenUnit] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getDashboard()
      .then((data) => {
        if (!active) return;
        const mergedUnits = mergeLocalUnitProgress(data.units);
        setDashboard({ ...data, units: mergedUnits });
      })
      .catch(() => {
        // Fallback a datos locales si el backend no responde
      });

    return () => {
      active = false;
    };
  }, [bestScoresSnapshot]);

  const totalUnits = dashboard ? dashboard.total_units_count : UNITS.length;
  const localPassedUnits = dashboard
    ? dashboard.units.filter(
        (unit) => unit.status === "COMPLETED" || (scores[unit.unit_id] ?? 0) >= 80
      ).length
    : 0;
  const passedUnits = dashboard
    ? Math.max(dashboard.completed_units_count, localPassedUnits)
    : UNITS.filter((u) => (scores[u.id] ?? 0) >= u.passingScore).length;
  const globalPct = dashboard
    ? Math.max(
        dashboard.global_progress_percent,
        totalUnits === 0 ? 0 : Math.round((passedUnits / totalUnits) * 100)
      )
    : totalUnits === 0
    ? 0
    : Math.round((passedUnits / totalUnits) * 100);

  const displayUnits = dashboard
    ? [...dashboard.units]
        .sort((a, b) => a.order - b.order)
        .map((au) => {
          const mockMeta = UNITS.find((u) => u.number === au.order);
          const localScore = scores[au.unit_id] ?? 0;
          const score = localScore || (au.status === "COMPLETED" ? 80 : 0);
          return {
            id: au.unit_id,
            number: au.order,
            title: au.title,
            status: au.status,
            score,
            description:
              mockMeta?.description ??
              "Estudia las tarjetas de la unidad y aprueba el cuestionario con al menos 80%.",
            objectives: mockMeta?.objectives ?? [
              "Comprender los conceptos clave de la unidad.",
              "Aplicar los principios éticos y normativos en casos prácticos.",
            ],
            flashcards: mockMeta?.flashcards ?? [],
          };
        })
    : UNITS.map((u) => {
        const score = scores[u.id] ?? 0;
        const passed = score >= u.passingScore;
        return {
          id: u.id,
          number: u.number,
          title: u.title,
          status: passed ? ("COMPLETED" as const) : ("UNLOCKED" as const),
          score,
          description: u.description,
          objectives: u.objectives,
          flashcards: u.flashcards,
        };
      });

  const avgScore =
    displayUnits.length === 0
      ? 0
      : Math.round(
          displayUnits.reduce((sum, u) => sum + u.score, 0) / displayUnits.length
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
      <p className={styles.sectionLabel}>Resumen por unidad</p>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Lo que has aprendido</h2>
        <span className={styles.sectionHint}>
          Despliega una unidad para consultar su contenido.
        </span>
      </div>

      {displayUnits.map((unit) => {
        const score = unit.score;
        const isOpen = openUnit === unit.id;
        const statusLabel =
          unit.status === "COMPLETED"
            ? "Aprobada"
            : unit.status === "LOCKED"
            ? "Bloqueada"
            : "En progreso";

        return (
          <div key={unit.id} className={styles.unitRow}>
            <div
              className={styles.unitRowHeader}
              onClick={() => setOpenUnit(isOpen ? null : unit.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setOpenUnit(isOpen ? null : unit.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
            >
              <span className={styles.unitNum}>
                {String(unit.number).padStart(2, "0")}
              </span>
              <div className={styles.unitInfo}>
                <p className={styles.unitName}>{unit.title}</p>
                <p className={styles.unitStatus}>{statusLabel}</p>
              </div>
              <span className={styles.unitScore}>
                {unit.status === "COMPLETED" ? `${score}%` : "—"}
                <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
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

                {unit.flashcards.length > 0 && (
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
                )}

                <p className={styles.bestResult}>
                  {unit.status === "COMPLETED"
                    ? `Unidad aprobada (mínimo 80%)`
                    : `Mejor resultado: ${score}% (mínimo 80% para aprobar)`}
                </p>

                {unit.status !== "LOCKED" && (
                  <Link
                    href={`/dashboard/unidad/${unit.id}`}
                    className={styles.continueLink}
                  >
                    Continuar unidad
                  </Link>
                )}
              </div>
            )}
          </div>
        );
      })}
    </DashboardShell>
  );
}
