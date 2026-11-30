"use client";

import { Suspense, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UNITS } from "@/lib/mock/data";
import { setUnitProgress } from "@/lib/mock/progress";
import Logo from "@/components/Logo";
import { OwlIcon } from "@/components/Logo";
import playerStyles from "../player.module.css";
import styles from "./intro.module.css";

export default function UnitIntroPage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <UnitIntroContent params={params} />
    </Suspense>
  );
}

function UnitIntroContent({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const { unitId } = use(params);
  const unit = UNITS.find((u) => u.id === unitId);
  if (!unit) notFound();

  return (
    <div className={playerStyles.page}>
      {/* Top bar */}
      <div className={playerStyles.topBar}>
        <div className={playerStyles.topLeft}>
          <Link href="/dashboard" className={playerStyles.homeLink}>
            <Logo />
          </Link>
        </div>
        <Link href="/dashboard" className={playerStyles.saveBtn}>
          Guardar y salir
        </Link>
      </div>

      {/* Body */}
      <div className={playerStyles.body} style={{ alignItems: "center" }}>
        <div className={styles.owlWrap}>
          <span className={styles.unitBgNumber} aria-hidden="true">
            {String(unit.number).padStart(2, "0")}
          </span>
          <div className={styles.owl}>
            <OwlIcon className={styles.owlSvg} />
          </div>
        </div>
        <p className={styles.unitMeta}>
          Unidad {unit.number} · {unit.durationMin} min
        </p>
        <h1 className={styles.title}>{unit.title}</h1>
        <p className={styles.desc}>{unit.description}</p>

        <div className={styles.divider} />

        <p className={styles.objectivesTitle}>Al terminar podrás</p>
        <ul className={styles.objectives}>
          {unit.objectives.map((obj) => (
            <li key={obj} className={styles.objective}>
              <span className={styles.check}>✓</span> {obj}
            </li>
          ))}
        </ul>

        <div className={styles.divider} />

        <Link
          href={`/dashboard/unidad/${unit.id}/tarjetas`}
          className={styles.startBtn}
          onClick={() => setUnitProgress(unit.id, "in_progress")}
        >
          Comenzar unidad
        </Link>
      </div>
    </div>
  );
}
