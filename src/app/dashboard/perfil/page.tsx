"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import DashboardShell from "../DashboardShell";
import { setUser } from "@/lib/auth/token";
import type { AuthUser } from "@/types/auth";
import styles from "./perfil.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function subscribeUser(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("juridev-user-updated", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("juridev-user-updated", callback);
  };
}

function getUserSnapshot(): string | null {
  return window.localStorage.getItem("juridev_user");
}

function getServerSnapshot(): string | null {
  return null;
}

function ProfileForm({ user }: { user: AuthUser | null }) {
  const [fullName, setFullName] = useState(user?.full_name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const initial = (fullName.trim() || user?.full_name || "U")
    .charAt(0)
    .toUpperCase();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSaved(false);

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();

    if (!cleanName) {
      setError("Ingresa tu nombre completo.");
      return;
    }

    if (!cleanEmail || !EMAIL_RE.test(cleanEmail)) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }

    const updatedUser: AuthUser = {
      id: user?.id ?? "test-user-1",
      full_name: cleanName,
      email: cleanEmail,
      privacy_notice_accepted: user?.privacy_notice_accepted ?? true,
      privacy_notice_accepted_at:
        user?.privacy_notice_accepted_at ?? new Date().toISOString(),
      privacy_notice_version: user?.privacy_notice_version ?? "v1.0-2026",
    };

    setUser(updatedUser);
    window.dispatchEvent(new Event("juridev-user-updated"));
    setSaved(true);
  }

  return (
    <div className={styles.card}>
      <div className={styles.avatarBox} aria-hidden="true">
        {initial}
      </div>

      <div className={styles.formCol}>
        <h1 className={styles.title}>Datos personales</h1>
        <p className={styles.subtitle}>
          Los cambios se aplicarán a tu perfil de aprendizaje.
        </p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
          {saved && (
            <p className={styles.success} role="status">
              Cambios guardados correctamente.
            </p>
          )}

          <div className={styles.field}>
            <label className={styles.label} htmlFor="perfil-name">
              Nombre completo
            </label>
            <input
              id="perfil-name"
              className={styles.input}
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                setSaved(false);
              }}
              placeholder="Tu nombre"
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="perfil-email">
              Correo electrónico
            </label>
            <input
              id="perfil-email"
              className={styles.input}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSaved(false);
              }}
              placeholder="tu@correo.com"
              required
            />
          </div>

          <button className={styles.submitBtn} type="submit">
            Guardar cambios
          </button>
        </form>
      </div>
    </div>
  );
}

export default function PerfilPage() {
  const userRaw = useSyncExternalStore(
    subscribeUser,
    getUserSnapshot,
    getServerSnapshot
  );

  const user: AuthUser | null = userRaw
    ? (() => {
        try {
          return JSON.parse(userRaw) as AuthUser;
        } catch {
          return null;
        }
      })()
    : null;

  return (
    <DashboardShell>
      <div className={styles.wrapper}>
        <ProfileForm
          key={`${user?.full_name ?? ""}-${user?.email ?? ""}`}
          user={user}
        />
      </div>
    </DashboardShell>
  );
}
