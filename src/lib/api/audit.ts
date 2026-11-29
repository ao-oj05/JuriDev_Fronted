/**
 * Módulo de auditoría, Derechos ARCO y salud del servidor — /api/v1/audit y /api/v1/health
 * CU-09A: Registro de operaciones de desarrolladores
 * CU-09B: Ejercicio de Derechos ARCO (Acceso, Rectificación, Cancelación, Oposición)
 * CU-09C: Consulta de bitácora de auditoría
 */

import { apiFetch } from "./client";
import type {
  ArcoRequest,
  AuditLogEntry,
  AuditLogsQuery,
  DeveloperOperationRequest,
  HealthData,
} from "./types";

/**
 * Healthcheck — GET /api/v1/health
 * Verifica que el servidor backend esté en línea.
 */
export async function checkHealth(): Promise<HealthData> {
  return apiFetch<HealthData>("/health");
}

/**
 * CU-09A — POST /api/v1/audit/developer-operation
 * Registra una operación Quién-Qué-Cuándo de mantenimiento.
 */
export async function logDeveloperOperation(
  payload: DeveloperOperationRequest,
): Promise<AuditLogEntry> {
  return apiFetch<AuditLogEntry>("/audit/developer-operation", {
    method: "POST",
    body: payload,
  });
}

/**
 * CU-09B — POST /api/v1/audit/arco
 * Ejecuta una solicitud de Derechos ARCO y guarda el acta en audit_logs.
 * Requiere Authorization: Bearer <token>.
 */
export async function submitArcoRequest(
  payload: ArcoRequest,
): Promise<unknown> {
  return apiFetch<unknown>("/audit/arco", {
    method: "POST",
    body: payload,
    requiresAuth: true,
  });
}

/**
 * CU-09C — GET /api/v1/audit/logs
 * Consulta la bitácora de auditoría en orden cronológico inverso.
 */
export async function getAuditLogs(
  query: AuditLogsQuery = {},
): Promise<AuditLogEntry[]> {
  const searchParams: Record<string, string | number> = {};
  if (query.actor_id) searchParams.actor_id = query.actor_id;
  if (query.target_collection) searchParams.target_collection = query.target_collection;
  if (query.action_type) searchParams.action_type = query.action_type;
  if (query.limit !== undefined) searchParams.limit = query.limit;

  return apiFetch<AuditLogEntry[]>("/audit/logs", { searchParams });
}
