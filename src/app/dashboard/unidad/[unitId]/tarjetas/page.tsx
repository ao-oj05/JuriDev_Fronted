"use client";

import { Suspense, use, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UNITS } from "@/lib/mock/data";
import { toggleFavorite as mockToggleFav, isFavorite } from "@/lib/mock/progress";
import { toggleFavorite as apiToggleFav } from "@/lib/api";
import Logo from "@/components/Logo";
import playerStyles from "../../player.module.css";
import styles from "./tarjetas.module.css";

export default function FlashcardsPage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <FlashcardsContent params={params} />
    </Suspense>
  );
}

function FlashcardsContent({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const { unitId } = use(params);
  const unit = UNITS.find((u) => u.id === unitId);
  if (!unit) notFound();

  const router = useRouter();
  const cards = unit.flashcards;

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [favs, setFavs] = useState<Record<string, boolean>>({});
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const initial: Record<string, boolean> = {};
    cards.forEach((c) => { initial[c.id] = isFavorite(c.id); });
    setFavs(initial);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const card = cards[index];
  const pct = Math.round(((index + 1) / cards.length) * 100);

  function handleFlip(e: React.MouseEvent) {
    // Don't flip when clicking the fav button
    if ((e.target as HTMLElement).closest("[data-favbtn]")) return;
    setFlipped((f) => !f);
  }

  function handleNext() {
    if (index < cards.length - 1) {
      setIndex(index + 1);
      setFlipped(false);
    } else {
      router.push(`/dashboard/unidad/${unitId}/cuestionario`);
    }
  }

  function handlePrev() {
    if (index > 0) {
      setIndex(index - 1);
      setFlipped(false);
    }
  }

  function handleFav(e: React.MouseEvent) {
    e.stopPropagation();
    // Intentar con el backend real; si falla, caer en mock
    const newState = !favs[card.id];
    setFavs((prev) => ({ ...prev, [card.id]: newState }));
    apiToggleFav({ unit_id: unitId, card_id: card.id }).catch(() => {
      // Fallback: usar mock local
      mockToggleFav(card.id);
    });
  }

  const isLast = index === cards.length - 1;

  return (
    <div className={playerStyles.page}>
      {/* Top bar */}
      <div className={playerStyles.topBar}>
        <div className={playerStyles.topLeft}>
          <Link href="/dashboard" className={playerStyles.homeLink}>
            <Logo />
          </Link>
          <div className={playerStyles.progressBarWrap}>
            <div
              className={playerStyles.progressBarFill}
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className={playerStyles.progressText}>
            Tarjeta {index + 1} de {cards.length}
          </span>
        </div>
        <Link href="/dashboard" className={playerStyles.saveBtn}>
          Guardar y salir
        </Link>
      </div>

      {/* Body */}
      <div className={playerStyles.body}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Tarjetas de estudio</p>
          <h1 className={styles.title}>Comprende antes de responder</h1>
        </div>

        {/* Flip card */}
        <div className={styles.scene} onClick={handleFlip} role="button" aria-label="Voltear tarjeta">
          <div className={`${styles.card} ${flipped ? styles.cardFlipped : ""}`}>
            {/* Front */}
            <div className={`${styles.face} ${styles.front}`}>
              <button
                data-favbtn
                className={`${styles.favBtn} ${favs[card.id] ? styles.favBtnActive : ""}`}
                onClick={handleFav}
                aria-label={favs[card.id] ? "Quitar de favoritos" : "Guardar en favoritos"}
              >
                {favs[card.id] ? "🧡" : "🤍"} {favs[card.id] ? "Guardada" : "Guardar"}
              </button>
              <p className={styles.frontLabel}>Concepto</p>
              <p className={styles.frontQuestion}>{card.concept}</p>
              <p className={styles.tapHint}>Toca para descubrir</p>
            </div>

            {/* Back */}
            <div className={`${styles.face} ${styles.back}`}>
              <button
                data-favbtn
                className={`${styles.favBtn} ${favs[card.id] ? styles.favBtnActive : ""}`}
                onClick={handleFav}
                aria-label={favs[card.id] ? "Quitar de favoritos" : "Guardar en favoritos"}
              >
                {favs[card.id] ? "🧡" : "🤍"} {favs[card.id] ? "Guardada" : "Guardar"}
              </button>
              <p className={styles.backLabel}>Explicación</p>
              <p className={styles.backExplanation}>{card.explanation}</p>
              {card.example && (
                <p className={styles.backExample}>
                  Ejemplo: {card.example}
                </p>
              )}
              <p className={styles.tapBack}>Toca para volver</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className={styles.nav}>
          <button className={styles.prevBtn} onClick={handlePrev} disabled={index === 0}>
            Anterior
          </button>
          <div className={styles.dots} aria-hidden>
            {cards.map((_, i) => (
              <span
                key={i}
                className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
              />
            ))}
          </div>
          <button className={styles.nextBtn} onClick={handleNext}>
            {isLast ? "Ir al cuestionario" : "Siguiente"}
          </button>
        </div>
      </div>
    </div>
  );
}
