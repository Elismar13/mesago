import type { Metadata } from "next";
import { OnboardingWizard } from "@/features/onboarding/components/onboarding-wizard";

export const metadata: Metadata = {
  title: "Configurar estabelecimento",
};

export default function OnboardingPage() {
  return <OnboardingWizard />;
}
