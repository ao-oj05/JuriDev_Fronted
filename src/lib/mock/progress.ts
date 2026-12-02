import type { UnitSummary } from "@/lib/api/types";

/** Almacenamiento local de progreso y favoritos; las puntuaciones se aíslan por cuenta. */

const KEY_FAVORITES = "juridev_favorites";
const KEY_BEST_SCORES = "juridev_best_scores";
const KEY_UNIT_PROGRESS = "juridev_unit_progress";

function getBestScoresKey(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const rawUser = localStorage.getItem("juridev_user");
    if (!rawUser) return null;
    const user = JSON.parse(rawUser) as { id?: unknown };
    return typeof user.id === "string" && user.id
      ? `${KEY_BEST_SCORES}:${encodeURIComponent(user.id)}`
      : null;
  } catch {
    return null;
  }
}

export function subscribeBestScores(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener("juridev-best-scores-updated", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("juridev-best-scores-updated", callback);
  };
}

export function getBestScoresSnapshot(): string {
  const key = getBestScoresKey();
  return key ? localStorage.getItem(key) ?? "{}" : "{}";
}

export function getServerBestScoresSnapshot(): string {
  return "{}";
}

export function parseBestScoresSnapshot(snapshot: string): Record<string, number> {
  try {
    const scores: unknown = JSON.parse(snapshot);
    return scores && typeof scores === "object"
      ? (scores as Record<string, number>)
      : {};
  } catch {
    return {};
  }
}

function parse<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

/* ── Favoritos ──────────────────────────────────────── */
export function getFavorites(): string[] {
  return parse<string[]>(KEY_FAVORITES, []);
}
export function toggleFavorite(cardId: string): boolean {
  const favs = getFavorites();
  const idx = favs.indexOf(cardId);
  if (idx === -1) {
    favs.push(cardId);
    save(KEY_FAVORITES, favs);
    return true; // ahora es favorito
  } else {
    favs.splice(idx, 1);
    save(KEY_FAVORITES, favs);
    return false;
  }
}
export function isFavorite(cardId: string): boolean {
  return getFavorites().includes(cardId);
}

/* ── Mejor puntaje por unidad ───────────────────────── */
export function getBestScore(unitId: string): number {
  const key = getBestScoresKey();
  if (!key) return 0;
  const scores = parse<Record<string, number>>(key, {});
  return scores[unitId] ?? 0;
}
export function saveBestScore(unitId: string, score: number) {
  const key = getBestScoresKey();
  if (!key) return;
  const scores = parse<Record<string, number>>(key, {});
  if (score > (scores[unitId] ?? 0)) {
    scores[unitId] = score;
    save(key, scores);
    window.dispatchEvent(new Event("juridev-best-scores-updated"));
  }
}

export function mergeLocalUnitProgress(units: UnitSummary[]): UnitSummary[] {
  let previousCompleted = false;
  return [...units]
    .sort((a, b) => a.order - b.order)
    .map((unit) => {
      const completed =
        unit.status === "COMPLETED" || getBestScore(unit.unit_id) >= 80;
      const status = completed
        ? "COMPLETED"
        : unit.status === "LOCKED" && previousCompleted
        ? "UNLOCKED"
        : unit.status;
      previousCompleted = status === "COMPLETED";
      return { ...unit, status };
    });
}

/* ── Progreso de tarjetas vistas ────────────────────── */
export function getUnitProgress(unitId: string): "not_started" | "in_progress" | "completed" {
  const prog = parse<Record<string, string>>(KEY_UNIT_PROGRESS, {});
  return (prog[unitId] as "not_started" | "in_progress" | "completed") ?? "not_started";
}
export function setUnitProgress(unitId: string, status: "not_started" | "in_progress" | "completed") {
  const prog = parse<Record<string, string>>(KEY_UNIT_PROGRESS, {});
  prog[unitId] = status;
  save(KEY_UNIT_PROGRESS, prog);
}
