import type { Metadata } from "next";
import LegalPageShell from "@/components/legal/LegalPageShell";
import { PRIVACY_NOTICE } from "@/lib/legal/documents";

export const metadata: Metadata = {
  title: "Aviso de Privacidad — JuriDev",
  description:
    "Aviso de Privacidad integral de JuriDev conforme a la LFPDPPP.",
};

export default function AvisoPrivacidadPage() {
  return <LegalPageShell doc={PRIVACY_NOTICE} />;
}
