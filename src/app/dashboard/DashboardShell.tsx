"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Logo from "@/components/Logo";
import { clearSession, getToken } from "@/lib/auth/token";
import type { AuthUser } from "@/types/auth";
import styles from "./shell.module.css";

type NavSection = "home" | "favoritos" | "progreso";

const emptySubscribe = () => () => {};

function getUserSnapshot(): string | null {
  return window.localStorage.getItem("juridev_user");
}

function getServerSnapshot(): string | null {
  return null;
}

export default function DashboardShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const userRaw = useSyncExternalStore(emptySubscribe, getUserSnapshot, getServerSnapshot);
  const user: AuthUser | null = userRaw
    ? (() => {
        try {
          return JSON.parse(userRaw) as AuthUser;
        } catch {
          return null;
        }
      })()
    : null;
  const checkedAuth = useRef(false);

  useEffect(() => {
    if (checkedAuth.current) return;
    checkedAuth.current = true;
    if (!getToken()) {
      router.replace("/login");
    }
  }, [router]);

  function handleLogout() {
    clearSession();
    router.push("/");
  }

  const initials = user?.full_name
    ? user.full_name
        .split(" ")
        .slice(0, 2)
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  const firstName = user?.full_name?.split(" ")[0] ?? "estudiante";

  const active: NavSection = pathname.includes("favoritos")
    ? "favoritos"
    : pathname.includes("progreso")
    ? "progreso"
    : "home";

  return (
    <div className={styles.shell}>
      {/* ── Sidebar ── */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <Link href="/dashboard" aria-label="JuriDev — Inicio">
            <Logo />
          </Link>
        </div>

        <div className={styles.profileBlock}>
          <span className={styles.avatar}>{initials}</span>
          <div className={styles.profileInfo}>
            <p className={styles.profileLabel}>Perfil</p>
            <p className={styles.profileName}>Ajustes de {firstName}</p>
          </div>
        </div>

        <p className={styles.navLabel}>Navegación</p>
        <nav className={styles.nav} aria-label="Principal">
          <Link
            href="/dashboard"
            className={`${styles.navItem} ${active === "home" ? styles.navItemActive : ""}`}
          >
            <span className={styles.navItemTitle}>🏠 Inicio</span>
            <span className={styles.navItemSub}>Tu recorrido</span>
          </Link>

          <Link
            href="/dashboard/favoritos"
            className={`${styles.navItem} ${active === "favoritos" ? styles.navItemActive : ""}`}
          >
            <span className={styles.navItemTitle}>🤍 Favoritos</span>
            <span className={styles.navItemSub}>Tarjetas guardadas</span>
          </Link>

          <Link
            href="/dashboard/progreso"
            className={`${styles.navItem} ${active === "progreso" ? styles.navItemActive : ""}`}
          >
            <span className={styles.navItemTitle}>📊 Mi progreso</span>
            <span className={styles.navItemSub}>Resultados y avance</span>
          </Link>
        </nav>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          ↪ Cerrar sesión
        </button>
      </aside>

      {/* ── Content ── */}
      <main className={styles.main}>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  );
}
