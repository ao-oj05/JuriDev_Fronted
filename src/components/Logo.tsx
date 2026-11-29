import Image from "next/image";
import styles from "./Logo.module.css";

/**
 * Símbolo original de JuriDev (búho).
 */
export function OwlIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/owl-icon.png"
      alt="Búho de JuriDev"
      width={504}
      height={518}
      className={[styles.owl, className].filter(Boolean).join(" ")}
      priority
    />
  );
}

type LogoProps = {
  /** "color" = sobre fondo claro · "negative" = sobre fondo oscuro */
  variant?: "color" | "negative";
  /** Mostrar solo el búho (sin el nombre) */
  onlyIcon?: boolean;
  className?: string;
};

/**
 * Logotipo original de JuriDev.
 */
export default function Logo({
  variant = "color",
  onlyIcon = false,
  className,
}: LogoProps) {
  return (
    <span
      className={[styles.logo, variant === "negative" ? styles.negative : "", className]
        .filter(Boolean)
        .join(" ")}
    >
      {onlyIcon ? (
        <OwlIcon />
      ) : (
        <Image
          src="/logo-juridev-horizontal.png"
          alt="JuriDev"
          width={709}
          height={209}
          className={styles.fullLogo}
          priority
        />
      )}
    </span>
  );
}
