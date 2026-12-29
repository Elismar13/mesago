"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Upload } from "lucide-react";
import { BrandMark } from "@/components/shared/brand-mark";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, label: "1 Negócio" },
  { id: 2, label: "2 Contato" },
  { id: 3, label: "3 Imagens" },
  { id: 4, label: "4 Cores" },
  { id: 5, label: "5 Entrega" },
  { id: 6, label: "6 Publicar" },
];

const THEME_PRESETS = [
  {
    id: "terracota-oliva",
    name: "Terracota & Oliva",
    description: "Acolhedor e artesanal (Padrão)",
    primary: "bg-[#E76F36]",
    secondary: "bg-[#26352E]",
  },
  {
    id: "brasa-grafite",
    name: "Brasa & Grafite",
    description: "Ideal para hamburguerias",
    primary: "bg-[#C8372D]",
    secondary: "bg-[#1C1C18]",
  },
  {
    id: "verde-bistro",
    name: "Verde Bistrô",
    description: "Fresco para cafés e saladas",
    primary: "bg-[#1E7E4E]",
    secondary: "bg-[#26352E]",
  },
] as const;

export function OnboardingWizard() {
  const [step, setStep] = useState(1);
  const [selectedTheme, setSelectedTheme] =
    useState<(typeof THEME_PRESETS)[number]["id"]>("terracota-oliva");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <BrandMark href="/" subtitle="Configuração inicial" />
          <Link
            href="/admin"
            className="text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            Sair e continuar depois
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Stepper */}
        <nav aria-label="Etapas do onboarding" className="flex flex-wrap gap-2">
          {STEPS.map((item) => {
            const isActive = item.id === step;
            const isDone = item.id < step;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStep(item.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  isActive
                    ? "bg-secondary text-secondary-foreground"
                    : isDone
                      ? "bg-success-soft text-on-success-soft"
                      : "bg-card border border-border text-muted-foreground hover:text-foreground"
                )}
              >
                {isDone ? <Check className="size-3.5" aria-hidden="true" /> : null}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <Card className="border-border bg-card shadow-none">
          <CardHeader>
            <CardTitle className="font-heading text-2xl">
              {step === 1 && "Qual é o nome do seu negócio?"}
              {step === 2 && "Conte sobre o seu estabelecimento"}
              {step === 3 && "Logotipo e banner da loja"}
              {step === 4 && "Escolha as cores da sua loja"}
              {step === 5 && "Entrega, retirada e WhatsApp"}
              {step === 6 && "Tudo pronto para publicar!"}
            </CardTitle>
            <CardDescription>
              Etapa {step} de {STEPS.length} — você pode editar esses dados no
              painel a qualquer momento.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {step === 1 && (
              <div className="space-y-4 max-w-lg">
                <div className="space-y-1.5">
                  <Label htmlFor="ob-name">Nome do estabelecimento</Label>
                  <Input
                    id="ob-name"
                    placeholder="Ex.: Forneria Bela Vista"
                    defaultValue="Forneria Bela Vista"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ob-slug">Endereço da sua vitrine</Label>
                  <Input
                    id="ob-slug"
                    className="font-mono text-xs"
                    defaultValue="forneria.mesago.app"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 max-w-lg">
                <div className="space-y-1.5">
                  <Label htmlFor="ob-desc">Descrição curta</Label>
                  <Textarea
                    id="ob-desc"
                    rows={3}
                    placeholder="Pizzas artesanais e focaccias de fermentação natural..."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ob-address">Endereço físico</Label>
                  <Input
                    id="ob-address"
                    placeholder="Rua Pamplona, 812 — Bela Vista, São Paulo"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-dashed border-outline p-6 text-center space-y-2">
                  <Upload className="size-6 mx-auto text-muted-foreground" />
                  <p className="text-sm font-semibold">Enviar logotipo</p>
                  <p className="text-xs text-muted-foreground">
                    PNG ou JPG quadrado (mín. 400×400px)
                  </p>
                </div>
                <div className="rounded-lg border border-dashed border-outline p-6 text-center space-y-2">
                  <Upload className="size-6 mx-auto text-muted-foreground" />
                  <p className="text-sm font-semibold">Enviar banner</p>
                  <p className="text-xs text-muted-foreground">
                    Imagem horizontal para o topo da vitrine
                  </p>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {THEME_PRESETS.map((preset) => {
                  const active = selectedTheme === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedTheme(preset.id)}
                      className={cn(
                        "rounded-lg border p-4 text-left transition-colors cursor-pointer space-y-3",
                        active
                          ? "border-primary bg-primary-soft/40"
                          : "border-border bg-card hover:bg-muted/50"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <span className={cn("size-5 rounded-full", preset.primary)} />
                        <span className={cn("size-5 rounded-full", preset.secondary)} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{preset.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {preset.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {step === 5 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 max-w-xl">
                <div className="space-y-1.5">
                  <Label htmlFor="ob-whatsapp">WhatsApp para pedidos</Label>
                  <Input id="ob-whatsapp" placeholder="(11) 99482-3100" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ob-fee">Taxa de entrega padrão</Label>
                  <Input id="ob-fee" placeholder="R$ 8,00" />
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="rounded-lg border border-border bg-muted/50 p-5 space-y-2">
                <p className="text-sm font-semibold text-foreground">
                  Sua loja está pronta para receber pedidos!
                </p>
                <p className="text-xs text-muted-foreground">
                  Acesse o painel para cadastrar seus primeiros produtos ou
                  visualize a prévia da vitrine pública.
                </p>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <Button
                type="button"
                variant="outline"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Voltar
              </Button>

              {step < STEPS.length ? (
                <Button
                  type="button"
                  onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))}
                >
                  Próxima etapa
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button variant="secondary" render={<Link href="/admin" />}>
                  Ir para o painel
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
