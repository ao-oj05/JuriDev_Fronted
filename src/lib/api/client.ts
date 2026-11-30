/**
 * Cliente HTTP base para la API REST de JuriDev.
 * Documentación: Guía Técnica del Backend — rutas bajo /api/v1.
 *
 * — Lee el token JWT automáticamente de localStorage ("juridev_token").
 * — Lanza ApiError con el código HTTP en caso de respuesta no-OK.
 * — Base URL: NEXT_PUBLIC_API_URL (default: https://juridev-backend.danemm.com/api/v1).
 */

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ?? "https://juridev-backend.danemm.com/api/v1"
).replace(/\/$/, "");

/** Error estructurado: transporta el código HTTP de la API (401, 403, 409…). */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly body?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Lee el token guardado en localStorage (sólo en cliente). */
function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("juridev_token");
}

export type ApiFetchOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  /** Cuerpo JSON (se serializa automáticamente). */
  body?: unknown;
  /**
   * Token JWT explícito. Si se omite y requiresAuth es true,
   * se lee de localStorage automáticamente.
   */
  token?: string | null;
  /** Si true, adjunta Authorization: Bearer <token> al request. */
  requiresAuth?: boolean;
  /** Query string, ej. { actor_id: "dev_243765", limit: 50 } */
  searchParams?: Record<string, string | number | boolean>;
};

export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const {
    method = "GET",
    body,
    token: explicitToken,
    requiresAuth = false,
    searchParams,
  } = options;

  const url = new URL(`${API_BASE}${path}`);
  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      url.searchParams.set(key, String(value));
    }
  }

  const headers: Record<string, string> = {};
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const token = explicitToken ?? (requiresAuth ? getStoredToken() : null);
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url.toString(), {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      data && typeof data === "object" && "message" in data
        ? String((data as { message: unknown }).message)
        : `Error ${response.status}`;
    throw new ApiError(response.status, message, data);
  }

  // El backend envuelve en { success, data, message }
  if (data && typeof data === "object" && "data" in data) {
    return (data as { data: T }).data;
  }
  return data as T;
}

export { API_BASE };
