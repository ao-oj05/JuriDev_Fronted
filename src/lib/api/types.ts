/**
 * Tipos de dominio para la API REST de JuriDev
 * Base URL: http://localhost:4000/api/v1 (dev) | var entorno NEXT_PUBLIC_API_URL
 */

// ─── Respuesta genérica del backend ───────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

// ─── Auth ──────────────────────────────────────────────────────────────────────
export interface UserPayload {
  id: string;
  full_name: string;
  email: string;
  privacy_notice_accepted: boolean;
  privacy_notice_accepted_at: string; // ISO 8601
  privacy_notice_version: string;     // "v1.0-2026"
}

export interface AuthData {
  token_jwt: string;
  user: UserPayload;
}

export interface RegisterRequest {
  full_name: string;
  email: string;
  password: string;
  privacy_notice_accepted: true; // debe ser estrictamente true (RN-06)
}

export interface LoginRequest {
  email: string;
  password: string;
}

// ─── Dashboard / Progreso ─────────────────────────────────────────────────────
export type UnitStatus = 'COMPLETED' | 'UNLOCKED' | 'LOCKED';

export interface UnitSummary {
  unit_id: string;
  order: number;
  title: string;
  total_flashcards: number;
  status: UnitStatus;
}

export interface DashboardData {
  global_progress_percent: number;
  completed_units_count: number;
  total_units_count: number;
  units: UnitSummary[];
}

// ─── Favoritos ────────────────────────────────────────────────────────────────
export interface FavoriteCard {
  card_id: string;
  unit_id: string;
  concept: string;
  definition: string;
  reference_urls: string[];
}

export interface ToggleFavoriteRequest {
  unit_id: string;
  card_id: string;
}

export interface ToggleFavoriteData {
  card_id: string;
  is_favorite: boolean;
  total_favorites: number;
  favorite_cards: FavoriteCard[];
}

export interface FavoritesData {
  favorite_cards: FavoriteCard[];
  total_favorites: number;
}

// ─── Flashcards ───────────────────────────────────────────────────────────────
export interface Flashcard {
  card_id: string;
  position: number;
  concept: string;
  definition: string;
  reference_urls: string[];
}

export interface FlashcardsData {
  unit_id: string;
  title: string;
  flashcards: Flashcard[];
}

// ─── Quiz ──────────────────────────────────────────────────────────────────────
export interface QuizQuestion {
  question_id: string;
  statement: string;
  options: string[];
  // correct_option_index es suprimido por el serializador (RN-03)
}

export interface QuizData {
  unit_id: string;
  total_questions: number;
  questions: QuizQuestion[];
}

export interface QuizAnswer {
  question_id: string;
  selected_option_index: number;
}

export interface QuizSubmitRequest {
  answers: QuizAnswer[];
}

export interface QuizResultData {
  attempt_id: string;
  unit_id: string;
  score: number;
  approval_threshold: number;
  is_approved: boolean;
  global_progress_percent: number;
  next_unit_unlocked: boolean;
  next_unit_id: string | null;
  submitted_at: string;
  message: string;
}

// ─── Healthcheck ──────────────────────────────────────────────────────────────
export interface HealthData {
  status: string;
}

// ─── Errores de API ───────────────────────────────────────────────────────────
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public body?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// ─── Auditoría y Derechos ARCO (/api/v1/audit) ────────────────────────────────
export type ArcoRightType =
  | "ARCO_ACCESS"
  | "ARCO_RECTIFICATION"
  | "ARCO_CANCELLATION"
  | "ARCO_OPPOSITION";

export interface ArcoRequest {
  right_type: ArcoRightType;
  target_user_id: string;
  reason_or_summary: string;
  rectification_data?: {
    full_name?: string;
    email?: string;
  };
}

export interface DeveloperOperationRequest {
  actor_id: string;
  actor_role: "DEVELOPER";
  actor_identifier: string;
  action_type: string;
  target_collection: string;
  target_document_id: string;
  change_summary: string;
  affected_fields: string[];
}

export interface AuditLogEntry {
  _id?: string;
  id?: string;
  actor_id: string;
  actor_role?: string;
  actor_identifier?: string;
  action_type: string;
  target_collection: string;
  target_document_id?: string;
  change_summary?: string;
  executed_at: string;
}

export interface AuditLogsQuery {
  actor_id?: string;
  target_collection?: string;
  action_type?: string;
  limit?: number;
}
