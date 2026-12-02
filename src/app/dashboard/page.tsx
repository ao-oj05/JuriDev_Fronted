"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  getBestScoresSnapshot,
  getServerBestScoresSnapshot,
  mergeLocalUnitProgress,
  parseBestScoresSnapshot,
  subscribeBestScores,
} from "@/lib/mock/progress";
import { UNITS } from "@/lib/mock/data";
import { getDashboard, ApiError } from "@/lib/api";
import type { AuthUser } from "@/types/auth";
import type { UnitSummary } from "@/lib/api";
import DashboardShell from "./DashboardShell";
import styles from "./home.module.css";

/** SVG ring progress */
function RingProgress({ pct }: { pct: number }) {
  const r = 70;
  const circ = 2 * Math.PI * r;
  const dash = circ * (pct / 100);
  return (
    <div className={styles.ring}>
      <svg viewBox="0 0 172 172" width={172} height={172}>
        <circle
          cx={86} cy={86} r={r}
          fill="none" stroke="#eaf0f6" strokeWidth={12}
        />
        <circle
          cx={86} cy={86} r={r}
          fill="none" stroke="#f77003" strokeWidth={12}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 86 86)"
        />
        {pct === 0 && (
          <circle cx={86} cy={16} r={6} fill="#f77003" />
        )}
      </svg>
      <div className={styles.ringText}>
        <span className={styles.ringValue}>{pct}%</span>
        <span className={styles.ringLabel}>progreso global</span>
      </div>
    </div>
  );
}

/** Calcula progreso global con datos mock (fallback cuando el backend no responde) */
function localProgress(unitIds: string[], scores: Record<string, number>) {
  const passed = unitIds.filter((id) => (scores[id] ?? 0) >= 80).length;
  return {
    pct: unitIds.length === 0 ? 0 : Math.round((passed / unitIds.length) * 100),
    passed,
  };
}

function subscribeUser(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener("juridev-user-updated", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("juridev-user-updated", callback);
  };
}

function getUserSnapshot(): string | null {
  return window.localStorage.getItem("juridev_user");
}

function getServerUserSnapshot(): string | null {
  return null;
}

export default function DashboardPage() {
  const userRaw = useSyncExternalStore(subscribeUser, getUserSnapshot, getServerUserSnapshot);
  const bestScoresSnapshot = useSyncExternalStore(
    subscribeBestScores,
    getBestScoresSnapshot,
    getServerBestScoresSnapshot
  );
  const scores = parseBestScoresSnapshot(bestScoresSnapshot);
  let user: AuthUser | null = null;
  try {
    user = userRaw ? (JSON.parse(userRaw) as AuthUser) : null;
  } catch {
    user = null;
  }
  const local = localProgress(UNITS.map((unit) => unit.id), scores);
  const [apiProgress, setApiProgress] = useState<{ pct: number; passed: number } | null>(null);
  const [apiUnits, setApiUnits] = useState<UnitSummary[] | null>(null);

  useEffect(() => {
    let active = true;
    // Intentar cargar datos reales del backend
    getDashboard()
      .then((data) => {
        if (!active) return;
        const mergedUnits = mergeLocalUnitProgress(data.units);
        const localPassed = mergedUnits.filter(
          (unit) => unit.status === "COMPLETED"
        ).length;
        const total = data.total_units_count || mergedUnits.length;
        setApiProgress({
          pct: Math.max(
            data.global_progress_percent,
            total === 0 ? 0 : Math.round((localPassed / total) * 100)
          ),
          passed: Math.max(data.completed_units_count, localPassed),
        });
        setApiUnits(mergedUnits);
      })
      .catch((err) => {
        if (!active) return;
        // El progreso local permanece visible si el backend no responde.
        if (err instanceof ApiError && err.status < 500) return;
        // Si es 401 → el router lo manejará con el guard de sesión
      });

    return () => {
      active = false;
    };
  }, [bestScoresSnapshot]);

  const firstName = user?.full_name?.split(" ")[0] ?? "estudiante";
  const pct = apiProgress?.pct ?? local.pct;
  const passed = apiProgress?.passed ?? local.passed;

  return (
    <DashboardShell>
      <p className={styles.eyebrow}>Tu espacio de aprendizaje</p>
      <h1 className={styles.hello}>Hola, {firstName}.</h1>
      <p className={styles.subtitle}>
        Aprende a reconocer las decisiones que definen a un profesional responsable.
      </p>

      <div className={styles.layout}>
        {/* ── Recorrido ── */}
        <div>
          <p className={styles.sectionLabel}>Tu recorrido</p>
          {(apiUnits
            ? [...apiUnits]
                .sort((a, b) => a.order - b.order)
                .map((au) => {
                  const mockMeta = UNITS.find((u) => u.number === au.order);
                  return {
                    id: au.unit_id,
                    number: au.order,
                    title: au.title,
                    description:
                      mockMeta?.description ??
                      "Explora las tarjetas de estudio y aprueba el cuestionario con al menos 80% para avanzar.",
                    durationMin: mockMeta?.durationMin ?? 25,
                    flashcardsCount: au.total_flashcards,
                    status: au.status,
                  };
                })
            : UNITS.map((u) => ({
                id: u.id,
                number: u.number,
                title: u.title,
                description: u.description,
                durationMin: u.durationMin,
                flashcardsCount: u.flashcards.length,
                status:
                  (scores[u.id] ?? 0) >= u.passingScore
                    ? ("COMPLETED" as const)
                    : undefined,
              }))
          ).map((unit) => {
            const isLocked = unit.status === "LOCKED";
            return (
              <div key={unit.id} className={styles.unitCard}>
                <span className={styles.unitNumber}>
                  {String(unit.number).padStart(2, "0")}
                </span>
                <div className={styles.unitBody}>
                  <p className={styles.unitMeta}>
                    {unit.durationMin} min · {unit.flashcardsCount} tarjetas
                    {unit.status && (
                      <span
                        className={
                          unit.status === "COMPLETED"
                            ? styles.statusCompleted
                            : unit.status === "LOCKED"
                            ? styles.statusLocked
                            : styles.statusUnlocked
                        }
                      >
                        {unit.status === "COMPLETED"
                          ? " · Completada"
                          : unit.status === "LOCKED"
                          ? " · Bloqueada"
                          : " · En progreso"}
                      </span>
                    )}
                  </p>
                  <h2 className={styles.unitTitle}>{unit.title}</h2>
                  <p className={styles.unitDesc}>{unit.description}</p>
                </div>
                {isLocked ? (
                  <span className={styles.lockedBtn}>🔒 Bloqueada</span>
                ) : (
                  <Link
                    href={`/dashboard/unidad/${unit.id}`}
                    className={styles.continueBtn}
                  >
                    Continuar
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Progress card ── */}
        <div className={styles.progressCard}>
          <p className={styles.progressTitle}>Tu progreso</p>
          <RingProgress pct={pct} />
          <div className={styles.divider} />
          <div className={styles.unitsCount}>
            <span className={styles.unitsValue}>{passed}</span>
            <span className={styles.unitsLabel}>unidades superadas</span>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
