import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Iniciar sesión — JuriDev",
  description: "Inicia sesión en JuriDev para continuar tu progreso.",
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Inicia sesión"
      subtitle="Continúa donde lo dejaste: tus unidades y favoritas te esperan."
    >
      <LoginForm />
    </AuthShell>
  );
}
