/**
 * Módulo de autenticación — /api/v1/auth
 * CU-01: Registro con aceptación del Aviso de Privacidad (RN-06)
 * CU-02: Inicio de sesión
 */

import { apiFetch } from "./client";
import type {
  AuthData,
  RegisterRequest,
  LoginRequest,
} from "./types";

/**
 * CU-01 — POST /api/v1/auth/register
 * Registra un nuevo estudiante. privacy_notice_accepted DEBE ser true.
 * Devuelve token_jwt y datos del usuario.
 */
export async function registerStudent(
  payload: RegisterRequest,
): Promise<AuthData> {
  return apiFetch<AuthData>("/auth/register", {
    method: "POST",
    body: payload,
  });
}

/**
 * CU-02 — POST /api/v1/auth/login
 * Inicia sesión. Devuelve token_jwt y datos del usuario.
 */
export async function loginStudent(
  payload: LoginRequest,
): Promise<AuthData> {
  return apiFetch<AuthData>("/auth/login", {
    method: "POST",
    body: payload,
  });
}
