/**
 * Almacenamiento local del progreso del usuario (modo mock sin backend).
 * Cuando el backend esté disponible, sustituir por llamadas a la API.
 */

const KEY_FAVORITES = "juridev_favorites";
const KEY_BEST_SCORES = "juridev_best_scores";
const KEY_UNIT_PROGRESS = "juridev_unit_progress";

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
  const scores = parse<Record<string, number>>(KEY_BEST_SCORES, {});
  return scores[unitId] ?? 0;
}
export function saveBestScore(unitId: string, score: number) {
  const scores = parse<Record<string, number>>(KEY_BEST_SCORES, {});
  if (score > (scores[unitId] ?? 0)) {
    scores[unitId] = score;
    save(KEY_BEST_SCORES, scores);
  }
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
