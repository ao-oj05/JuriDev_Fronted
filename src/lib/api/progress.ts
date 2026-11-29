/**
 * Módulo de progreso y favoritos — /api/v1/progress
 * CU-03: Panel principal con porcentaje global
 * CU-05: Marcar/desmarcar flashcard como favorita
 * CU-06: Galería global de favoritas
 */

import { apiFetch } from "./client";
import type {
  DashboardData,
  FavoritesData,
  ToggleFavoriteData,
  ToggleFavoriteRequest,
} from "./types";

/**
 * CU-03 — GET /api/v1/progress/dashboard
 * Devuelve global_progress_percent, unidades con estatus COMPLETED/UNLOCKED/LOCKED.
 * Requiere Authorization: Bearer <token>.
 */
export async function getDashboard(): Promise<DashboardData> {
  return apiFetch<DashboardData>("/progress/dashboard", {
    requiresAuth: true,
  });
}

/**
 * CU-05 — POST /api/v1/progress/favorites/toggle
 * Marca o desmarca una flashcard como favorita (Extended Reference Pattern).
 * Requiere Authorization: Bearer <token>.
 */
export async function toggleFavorite(
  payload: ToggleFavoriteRequest,
): Promise<ToggleFavoriteData> {
  return apiFetch<ToggleFavoriteData>("/progress/favorites/toggle", {
    method: "POST",
    body: payload,
    requiresAuth: true,
  });
}

/**
 * CU-06 — GET /api/v1/progress/favorites
 * Consulta toda la galería de favoritas del estudiante.
 * Requiere Authorization: Bearer <token>.
 */
export async function getFavorites(): Promise<FavoritesData> {
  return apiFetch<FavoritesData>("/progress/favorites", {
    requiresAuth: true,
  });
}
