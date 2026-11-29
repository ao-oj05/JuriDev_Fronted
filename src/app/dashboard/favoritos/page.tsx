"use client";

import { useEffect, useRef, useState } from "react";
import DashboardShell from "../DashboardShell";
import { getFavorites, toggleFavorite } from "@/lib/mock/progress";
import { UNITS } from "@/lib/mock/data";
import type { Flashcard } from "@/lib/mock/data";
import styles from "./favoritos.module.css";

type FavCard = Flashcard & { unitTitle: string };

export default function FavoritosPage() {
  const [cards, setCards] = useState<FavCard[]>([]);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const initialized = useRef(false);

  function buildCards(): FavCard[] {
    const favIds = getFavorites();
    const result: FavCard[] = [];
    for (const unit of UNITS) {
      for (const card of unit.flashcards) {
        if (favIds.includes(card.id)) {
          result.push({ ...card, unitTitle: unit.title });
        }
      }
    }
    return result;
  }

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    setCards(buildCards());
   
  }, []);
  function handleFlip(id: string) {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleRemoveFav(id: string, e: React.MouseEvent) {
    e.stopPropagation();
    toggleFavorite(id);
    setCards(buildCards());
  }

  return (
    <DashboardShell>
      <p className={styles.eyebrow}>Repaso personal</p>
      <h1 className={styles.title}>
        Tus ideas importantes,{"\n"}en un solo lugar.
      </h1>
      <p className={styles.subtitle}>
        Vuelve a los conceptos que guardaste y toca cada tarjeta para ver su explicación.
      </p>

      {cards.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyIcon}>🤍</p>
          <p className={styles.emptyText}>
            Aún no tienes tarjetas guardadas.
            <br />
            Guárdalas desde las sesiones de estudio.
          </p>
        </div>
      ) : (
        <div className={styles.grid}>
          {cards.map((card) => (
            <div
              key={card.id}
              className={styles.scene}
              onClick={() => handleFlip(card.id)}
              role="button"
              aria-label="Ver explicación"
            >
              <div
                className={`${styles.card} ${flipped[card.id] ? styles.cardFlipped : ""}`}
              >
                {/* Front */}
                <div className={`${styles.face} ${styles.front}`}>
                  <div className={styles.cardTopRow}>
                    <span className={styles.cardUnit}>
                      {card.unitTitle.toUpperCase()}
                    </span>
                    <button
                      className={styles.favHeart}
                      onClick={(e) => handleRemoveFav(card.id, e)}
                      aria-label="Quitar de favoritos"
                    >
                      🧡
                    </button>
                  </div>
                  <p className={styles.cardConcept}>{card.concept}</p>
                  <p className={styles.seeExplanation}>Ver explicación</p>
                </div>

                {/* Back */}
                <div className={`${styles.face} ${styles.back}`}>
                  <p className={styles.backLabel}>Explicación</p>
                  <p className={styles.backText}>{card.explanation}</p>
                  <p className={styles.tapBack}>Toca para volver</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
