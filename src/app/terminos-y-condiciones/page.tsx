import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import { TERMS_AND_CONDITIONS } from "@/lib/legal/documents";

export const metadata: Metadata = {
  title: "Términos y Condiciones — JuriDev",
  description:
    "Términos y Condiciones con descargo de responsabilidad y cumplimiento WCAG 2.1 AA de JuriDev.",
};

export default function TerminosCondicionesPage() {
  return <LegalPageShell doc={TERMS_AND_CONDITIONS} />;
}
