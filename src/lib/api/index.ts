/**
 * Barrel export de la capa de API de JuriDev.
 * Importa desde aquí en lugar de acceder a los módulos directamente.
 *
 * Ejemplo:
 *   import { loginStudent, getDashboard, getFlashcards } from "@/lib/api";
 */

export { apiFetch, ApiError, API_BASE } from "./client";
export type { ApiFetchOptions } from "./client";

export { registerStudent, loginStudent } from "./auth";
export { getDashboard, toggleFavorite, getFavorites } from "./progress";
export { getFlashcards, getQuiz, submitQuiz } from "./units";
export {
  checkHealth,
  logDeveloperOperation,
  submitArcoRequest,
  getAuditLogs,
} from "./audit";

export type {
  // Auth
  UserPayload,
  AuthData,
  RegisterRequest,
  LoginRequest,
  // Dashboard
  UnitStatus,
  UnitSummary,
  DashboardData,
  // Favoritos
  FavoriteCard,
  ToggleFavoriteRequest,
  ToggleFavoriteData,
  FavoritesData,
  // Flashcards
  Flashcard,
  FlashcardsData,
  // Quiz
  QuizQuestion,
  QuizData,
  QuizAnswer,
  QuizSubmitRequest,
  QuizResultData,
  // Auditoría y ARCO
  ArcoRightType,
  ArcoRequest,
  DeveloperOperationRequest,
  AuditLogEntry,
  AuditLogsQuery,
  // Misc
  ApiResponse,
  HealthData,
} from "./types";
