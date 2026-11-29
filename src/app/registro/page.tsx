import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Crear cuenta — JuriDev",
  description:
    "Regístrate en JuriDev y comienza tu ruta de ética profesional para ingeniería de software.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Crea tu cuenta"
      subtitle="Empieza a aprender ética profesional con una ruta clara y a tu ritmo."
    >
      <RegisterForm />
    </AuthShell>
  );
}
