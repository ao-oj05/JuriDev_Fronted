import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

/* Tipografía primaria: títulos, botones y cifras (Manual §Tipografías) */
const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

/* Tipografía secundaria: párrafos, formularios y mensajes */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JuriDev — Desarrolla software. Decide con ética.",
  description:
    "Plataforma educativa de ética profesional, principios deontológicos y propiedad intelectual para ingeniería de software. Flashcards y cuestionarios por unidad con estándar aprobatorio del 80 %.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${poppins.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
