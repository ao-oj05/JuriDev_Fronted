"use client";

import { useEffect, useRef, useState } from "react";
import DashboardShell from "../DashboardShell";
import { getFavorites as getMockFavorites, toggleFavorite as mockToggle } from "@/lib/mock/progress";
import { getDashboard, getFavorites, toggleFavorite } from "@/lib/api";
import { UNITS } from "@/lib/mock/data";
import type { Flashcard } from "@/lib/mock/data";
import type { FavoriteCard } from "@/lib/api";
import styles from "./favoritos.module.css";

type FavCard = {
  id: string;
  unitId: string;
  concept: string;
  definition: string;
  unitTitle: string;
};

function toFavCard(fc: FavoriteCard, unitTitles: Record<string, string>): FavCard {
  return {
    id: fc.card_id,
    unitId: fc.unit_id,
    concept: fc.concept,
    definition: fc.definition,
    unitTitle:
      unitTitles[fc.unit_id] ??
      UNITS.find((unit) => unit.id === fc.unit_id)?.title ??
      "Unidad de estudio",
  };
}

function buildMockCards(): FavCard[] {
  const favIds = getMockFavorites();
  const result: FavCard[] = [];
  for (const unit of UNITS) {
    for (const card of unit.flashcards as Flashcard[]) {
      if (favIds.includes(card.id)) {
        result.push({
          id: card.id,
          unitId: unit.id,
          concept: card.concept,
          definition: (card as unknown as { explanation: string }).explanation,
          unitTitle: unit.title,
        });
      }
    }
  }
  return result;
}

export default function FavoritosPage() {
  const [cards, setCards] = useState<FavCard[]>([]);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [useApi, setUseApi] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Intentar cargar desde backend
    Promise.all([
      getFavorites(),
      getDashboard().catch(() => null),
    ])
      .then(([data, dashboard]) => {
        const titles = Object.fromEntries(
          dashboard?.units.map((unit) => [unit.unit_id, unit.title]) ?? []
        );
        setCards(data.favorite_cards.map((card) => toFavCard(card, titles)));
        setUseApi(true);
      })
      .catch(() => {
        // Fallback a datos mock locales
        setCards(buildMockCards());
      });
  }, []);

  function handleFlip(id: string) {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  async function handleRemoveFav(id: string, e: React.MouseEvent) {
    e.stopPropagation();
    if (useApi) {
      const card = cards.find((c) => c.id === id);
      if (!card) return;
      try {
        await toggleFavorite({ unit_id: card.unitId, card_id: id });
        setCards((prev) => prev.filter((c) => c.id !== id));
        setError(null);
      } catch {
        setError("No se pudo quitar la tarjeta de favoritos. Intenta de nuevo.");
      }
    } else {
      mockToggle(id);
      setCards(buildMockCards());
    }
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

      {error && <p role="alert">{error}</p>}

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
                      {card.unitTitle}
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
                  <p className={styles.backText}>{card.definition}</p>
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
