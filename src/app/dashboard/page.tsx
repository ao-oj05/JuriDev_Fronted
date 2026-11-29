"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getUser } from "@/lib/auth/token";
import { getBestScore } from "@/lib/mock/progress";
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
function localProgress(unitIds: string[]) {
  const passed = unitIds.filter((id) => getBestScore(id) >= 70).length;
  return {
    pct: unitIds.length === 0 ? 0 : Math.round((passed / unitIds.length) * 100),
    passed,
  };
}

export default function DashboardPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [pct, setPct] = useState(0);
  const [passed, setPassed] = useState(0);
  const [apiUnits, setApiUnits] = useState<UnitSummary[] | null>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const u = getUser<AuthUser>();
    setUser(u);

    // Intentar cargar datos reales del backend
    getDashboard()
      .then((data) => {
        setPct(data.global_progress_percent);
        setPassed(data.completed_units_count);
        setApiUnits(data.units);
      })
      .catch((err) => {
        // Fallback a datos locales si el backend no está disponible
        if (!(err instanceof ApiError) || err.status >= 500) {
          const ids = UNITS.map((u2) => u2.id);
          const local = localProgress(ids);
          setPct(local.pct);
          setPassed(local.passed);
        }
        // Si es 401 → el router lo manejará con el guard de sesión
      });
  }, []);

  const firstName = user?.full_name?.split(" ")[0] ?? "estudiante";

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
          {UNITS.map((unit) => {
            // Si tenemos datos del backend, usar el estatus real de la unidad
            const apiUnit = apiUnits?.find((au) => au.order === unit.number);
            const isLocked = apiUnit?.status === "LOCKED";
            return (
              <div key={unit.id} className={styles.unitCard}>
                <span className={styles.unitNumber}>
                  {String(unit.number).padStart(2, "0")}
                </span>
                <div className={styles.unitBody}>
                  <p className={styles.unitMeta}>
                    {unit.durationMin} min · {unit.flashcards.length} tarjetas
                    {apiUnit && (
                      <span className={
                        apiUnit.status === "COMPLETED"
                          ? styles.statusCompleted
                          : apiUnit.status === "LOCKED"
                          ? styles.statusLocked
                          : styles.statusUnlocked
                      }>
                        {apiUnit.status === "COMPLETED"
                          ? " · Completada"
                          : apiUnit.status === "LOCKED"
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
