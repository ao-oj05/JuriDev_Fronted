/**
 * Cliente HTTP mínimo para la API REST de JuriDev.
 * Documentación: Guía Técnica del Backend — rutas bajo /api/v1.
 *
 * Uso:
 *   const res = await apiFetch<DashboardResponse>("/progress/dashboard", { token });
 */

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

/** Error estructurado: transporta el código HTTP de la API (401, 403, 409...). */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ApiFetchOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  /** Cuerpo JSON (se serializa automáticamente). */
  body?: unknown;
  /** token_jwt devuelto por /auth/login o /auth/register. */
  token?: string | null;
  /** Query string, ej. { actor_id: "dev_243765", limit: 50 } */
  searchParams?: Record<string, string | number | boolean>;
};

export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const { method = "GET", body, token, searchParams } = options;

  const url = new URL(`${API_BASE}${path}`);
  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      url.searchParams.set(key, String(value));
    }
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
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
      (data && typeof data === "object" && "message" in data
        ? String((data as { message: unknown }).message)
        : null) ?? `Error ${response.status}`;
    throw new ApiError(response.status, message);
  }

  return data as T;
}

export { API_BASE };
