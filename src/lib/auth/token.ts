/**
 * Almacenamiento del token_jwt (vigencia 8h según el backend).
 * Solo accesible desde el navegador: se usa localStorage con guardas.
 */

const TOKEN_KEY = "juridev_token";
const USER_KEY = "juridev_user";

const canUseStorage = () => typeof window !== "undefined";

export function getToken(): string | null {
  if (!canUseStorage()) return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearSession(): void {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}

/** Guarda el usuario sanitizado devuelto por /auth/login y /auth/register. */
export function setUser(user: unknown): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getUser<T>(): T | null {
  if (!canUseStorage()) return null;
  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}
