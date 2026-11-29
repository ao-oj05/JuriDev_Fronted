/**
 * Módulo de unidades — /api/v1/units
 * CU-04: Visualización secuencial de flashcards
 * CU-07: Muestreo aleatorio de 10 reactivos (quiz)
 * CU-08: Calificación, registro y desbloqueo de unidad siguiente
 */

import { apiFetch } from "./client";
import type {
  FlashcardsData,
  QuizData,
  QuizResultData,
  QuizSubmitRequest,
} from "./types";

/**
 * CU-04 — GET /api/v1/units/:unitId/flashcards
 * Devuelve las flashcards de la unidad en orden de posición.
 * El middleware unitSequenceGuard retorna 403 si la unidad está bloqueada.
 * Requiere Authorization: Bearer <token>.
 */
export async function getFlashcards(unitId: string): Promise<FlashcardsData> {
  return apiFetch<FlashcardsData>(`/units/${unitId}/flashcards`, {
    requiresAuth: true,
  });
}

/**
 * CU-07 — GET /api/v1/units/:unitId/quiz
 * Retorna 10 reactivos aleatorizados (Fisher-Yates).
 * correct_option_index está suprimido por el serializador (RN-03).
 * Requiere Authorization: Bearer <token>.
 */
export async function getQuiz(unitId: string): Promise<QuizData> {
  return apiFetch<QuizData>(`/units/${unitId}/quiz`, {
    requiresAuth: true,
  });
}

/**
 * CU-08 — POST /api/v1/units/:unitId/quiz/submit
 * Envía las 10 respuestas, recibe calificación y estado de desbloqueo.
 * Si score >= 80 (RN-01), se desbloquea la unidad siguiente.
 * Requiere Authorization: Bearer <token>.
 */
export async function submitQuiz(
  unitId: string,
  payload: QuizSubmitRequest,
): Promise<QuizResultData> {
  return apiFetch<QuizResultData>(`/units/${unitId}/quiz/submit`, {
    method: "POST",
    body: payload,
    requiresAuth: true,
  });
}
