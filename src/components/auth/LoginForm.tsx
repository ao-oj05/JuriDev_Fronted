"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiFetch, ApiError } from "@/lib/api/client";
import { setToken, setUser } from "@/lib/auth/token";
import type { AuthResponse } from "@/types/auth";
import styles from "./AuthForm.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Inicio de sesión — POST /api/v1/auth/login (CU-02).
 * El backend responde 401 con credenciales inválidas y 200 correctas.
 */
export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function loginAsTestUser(customEmail?: string) {
    const cleanEmail = customEmail?.trim() || "prueba@juridev.local";
    setToken("dev-test-token");
    setUser({
      id: "test-user-1",
      full_name: "Usuario de Prueba",
      email: cleanEmail,
      privacy_notice_accepted: true,
      privacy_notice_accepted_at: new Date().toISOString(),
      privacy_notice_version: "v1.0-2026",
    });
    router.push("/dashboard");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (email && !EMAIL_RE.test(email)) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }

    // Modo prueba: si no se ingresa contraseña, permite entrar sin conectar al backend(de mietras ).
    if (!password) {
      loginAsTestUser(email);
      return;
    }

    if (!email) {
      setError("Ingresa tu correo electrónico.");
      return;
    }

    setLoading(true);
    try {
      const response = await apiFetch<AuthResponse>("/auth/login", {
        method: "POST",
        body: { email, password },
      });
      setToken(response.data.token_jwt);
      setUser(response.data.user);
      router.push("/dashboard");
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setError("Correo o contraseña incorrectos.");
      } else if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("No se pudo conectar con el servidor. Intenta de nuevo.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.field}>
        <label className={styles.label} htmlFor="email">
          Correo electrónico
        </label>
        <input
          id="email"
          className={styles.input}
          type="email"
          autoComplete="email"
          placeholder="tu@universidad.edu.mx"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="password">
          Contraseña
        </label>
        <input
          id="password"
          className={styles.input}
          type="password"
          autoComplete="current-password"
          placeholder="Tu contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button className={styles.submit} type="submit" disabled={loading}>
        {loading ? "Iniciando sesión…" : "Iniciar sesión"}
      </button>

      <button
        className={styles.testButton}
        type="button"
        onClick={() => loginAsTestUser(email)}
        disabled={loading}
      >
        Entrar sin contraseña (modo prueba)
      </button>

      <p className={styles.alt}>
        ¿Aún no tienes cuenta? <Link href="/registro">Regístrate gratis</Link>
      </p>
    </form>
  );
}
