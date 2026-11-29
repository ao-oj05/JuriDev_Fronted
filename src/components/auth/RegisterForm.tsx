"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiFetch, ApiError } from "@/lib/api/client";
import { setToken, setUser } from "@/lib/auth/token";
import {
  PRIVACY_NOTICE,
  TERMS_AND_CONDITIONS,
  type LegalDocument,
} from "@/lib/legal/documents";
import type { AuthResponse } from "@/types/auth";
import LegalModal from "./LegalModal";
import styles from "./AuthForm.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Registro de estudiante — POST /api/v1/auth/register (CU-01).
 * Requiere aceptar el Aviso de Privacidad (RN-06) y los Términos y Condiciones.
 */
export default function RegisterForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [privacy, setPrivacy] = useState(false);
  const [terms, setTerms] = useState(false);
  const [openDoc, setOpenDoc] = useState<LegalDocument | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleAcceptFromModal(docId: LegalDocument["id"]) {
    if (docId === "privacy") setPrivacy(true);
    if (docId === "terms") setTerms(true);
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!fullName.trim() || !email || !password || !confirm) {
      setError("Completa todos los campos.");
      return;
    }
    if (!EMAIL_RE.test(email)) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }
    if (password !== confirm) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    if (!privacy && !terms) {
      setError(
        "Debes leer y aceptar el Aviso de Privacidad y los Términos y Condiciones para crear tu cuenta."
      );
      return;
    }
    if (!privacy) {
      setError("Debes aceptar el Aviso de Privacidad para crear tu cuenta (RN-06).");
      return;
    }
    if (!terms) {
      setError("Debes aceptar los Términos y Condiciones para crear tu cuenta.");
      return;
    }

    setLoading(true);
    try {
      const response = await apiFetch<AuthResponse>("/auth/register", {
        method: "POST",
        body: {
          full_name: fullName.trim(),
          email,
          password,
          privacy_notice_accepted: privacy,
          terms_accepted: terms,
        },
      });
      setToken(response.data.token_jwt);
      setUser(response.data.user);
      router.push("/dashboard");
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setError("Ese correo ya está registrado. Inicia sesión para continuar.");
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
    <>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <div className={styles.field}>
          <label className={styles.label} htmlFor="full_name">
            Nombre completo
          </label>
          <input
            id="full_name"
            className={styles.input}
            type="text"
            autoComplete="name"
            placeholder="Emma Reyes Preciado"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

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
            autoComplete="new-password"
            placeholder="Mínimo 8 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="confirm_password">
            Confirmar contraseña
          </label>
          <input
            id="confirm_password"
            className={styles.input}
            type="password"
            autoComplete="new-password"
            placeholder="Repite tu contraseña"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </div>

        <div className={styles.legalGroup}>
          <div className={styles.checkboxRow}>
            <input
              id="privacy_notice"
              className={styles.checkbox}
              type="checkbox"
              checked={privacy}
              onChange={(e) => setPrivacy(e.target.checked)}
              required
            />
            <label className={styles.privacyText} htmlFor="privacy_notice">
              He leído y acepto el{" "}
              <button
                type="button"
                className={styles.legalLinkBtn}
                onClick={() => setOpenDoc(PRIVACY_NOTICE)}
              >
                Aviso de Privacidad
              </button>{" "}
              de JuriDev (v1.0-2026).
            </label>
          </div>

          <div className={styles.checkboxRow}>
            <input
              id="terms_conditions"
              className={styles.checkbox}
              type="checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
              required
            />
            <label className={styles.privacyText} htmlFor="terms_conditions">
              He leído y acepto los{" "}
              <button
                type="button"
                className={styles.legalLinkBtn}
                onClick={() => setOpenDoc(TERMS_AND_CONDITIONS)}
              >
                Términos y Condiciones
              </button>{" "}
              con descargo de responsabilidad.
            </label>
          </div>
        </div>

        <button className={styles.submit} type="submit" disabled={loading}>
          {loading ? "Creando cuenta…" : "Crear cuenta gratis"}
        </button>

        <p className={styles.alt}>
          ¿Ya tienes cuenta? <Link href="/login">Inicia sesión</Link>
        </p>
      </form>

      <LegalModal
        doc={openDoc}
        onClose={() => setOpenDoc(null)}
        onAccept={handleAcceptFromModal}
      />
    </>
  );
}
