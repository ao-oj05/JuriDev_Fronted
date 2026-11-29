"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Logo, { OwlIcon } from "@/components/Logo";
import { clearSession, getToken } from "@/lib/auth/token";
import type { AuthUser } from "@/types/auth";
import styles from "./shell.module.css";

type NavSection = "home" | "favoritos" | "progreso" | "perfil";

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

function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.5s-7.5-4.8-9.5-9.2C.9 7.8 3.2 4.5 6.8 4.5c2 0 3.8 1 5.2 2.7 1.4-1.7 3.2-2.7 5.2-2.7 3.6 0 5.9 3.3 4.3 6.8-2 4.4-9.5 9.2-9.5 9.2Z" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 19v-5" />
      <path d="M12 19V5" />
      <path d="M18 19v-9" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

export default function DashboardShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const userRaw = useSyncExternalStore(subscribeUser, getUserSnapshot, getServerSnapshot);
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
        .filter(Boolean)
        .slice(0, 1)
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  const firstName = user?.full_name?.split(" ")[0] ?? "estudiante";

  const active: NavSection = pathname.includes("favoritos")
    ? "favoritos"
    : pathname.includes("progreso")
    ? "progreso"
    : pathname.includes("perfil")
    ? "perfil"
    : "home";

  return (
    <div className={styles.shell}>
      {/* ── Sidebar ── */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <Link href="/dashboard" aria-label="JuriDev — Inicio" className={styles.logoLink}>
            <span className={styles.logoCollapsed}>
              <OwlIcon className={styles.collapsedOwl} />
            </span>
            <span className={styles.logoExpanded}>
              <Logo />
            </span>
          </Link>
        </div>

        <Link
          href="/dashboard/perfil"
          className={`${styles.profileBlock} ${active === "perfil" ? styles.profileBlockActive : ""}`}
          title="Datos personales"
        >
          <span className={styles.avatar}>{initials}</span>
          <div className={styles.profileInfo}>
            <p className={styles.profileLabel}>Perfil</p>
            <p className={styles.profileName}>Ajustes de {firstName}</p>
          </div>
          <span className={styles.profileGear}>
            <GearIcon />
          </span>
        </Link>

        <p className={styles.navLabel}>Navegación</p>
        <nav className={styles.nav} aria-label="Principal">
          <Link
            href="/dashboard"
            className={`${styles.navItem} ${active === "home" ? styles.navItemActive : ""}`}
            title="Inicio"
          >
            <span className={styles.navIcon}>
              <HomeIcon />
            </span>
            <span className={styles.navText}>
              <span className={styles.navItemTitle}>Inicio</span>
              <span className={styles.navItemSub}>Tu recorrido</span>
            </span>
          </Link>

          <Link
            href="/dashboard/favoritos"
            className={`${styles.navItem} ${active === "favoritos" ? styles.navItemActive : ""}`}
            title="Favoritos"
          >
            <span className={styles.navIcon}>
              <HeartIcon />
            </span>
            <span className={styles.navText}>
              <span className={styles.navItemTitle}>Favoritos</span>
              <span className={styles.navItemSub}>Tarjetas guardadas</span>
            </span>
          </Link>

          <Link
            href="/dashboard/progreso"
            className={`${styles.navItem} ${active === "progreso" ? styles.navItemActive : ""}`}
            title="Mi progreso"
          >
            <span className={styles.navIcon}>
              <ChartIcon />
            </span>
            <span className={styles.navText}>
              <span className={styles.navItemTitle}>Mi progreso</span>
              <span className={styles.navItemSub}>Resultados y avance</span>
            </span>
          </Link>
        </nav>

        <div className={styles.logoutWrap}>
          <button className={styles.logoutBtn} onClick={handleLogout} title="Cerrar sesión">
            <span className={styles.navIcon}>
              <LogoutIcon />
            </span>
            <span className={styles.logoutText}>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      {/* ── Content ── */}
      <main className={styles.main}>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  );
}
