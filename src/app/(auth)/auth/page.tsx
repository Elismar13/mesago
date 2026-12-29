import type { Metadata } from "next";
import { AuthScreen } from "@/features/auth/components/auth-card";

export const metadata: Metadata = {
  title: "Entrar ou criar conta",
};

export default function AuthPage() {
  return <AuthScreen />;
}
