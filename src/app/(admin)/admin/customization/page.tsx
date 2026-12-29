import type { Metadata } from "next";
import { Save } from "lucide-react";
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
import { DEMO_STORE } from "@/domain/mock-data";

export const metadata: Metadata = {
  title: "Personalização",
};

export default function AdminCustomizationPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl sm:text-[28px] text-foreground">
            Personalização da loja
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Ajuste identidade visual, nome, descrição e informações da vitrine.
          </p>
        </div>

        <Button variant="secondary">
          <Save className="size-4" aria-hidden="true" />
          Salvar alterações
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card shadow-none">
          <CardHeader>
            <CardTitle className="font-heading text-lg">
              Nome e descrição
            </CardTitle>
            <CardDescription>
              Exibidos no cabeçalho e nos compartilhamentos da sua loja.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="store-name">Nome do estabelecimento</Label>
              <Input id="store-name" defaultValue={DEMO_STORE.name} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="store-description">Descrição curta</Label>
              <Textarea
                id="store-description"
                rows={3}
                defaultValue={DEMO_STORE.description}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card shadow-none">
          <CardHeader>
            <CardTitle className="font-heading text-lg">
              Cores da loja
            </CardTitle>
            <CardDescription>
              Paleta aplicada aos botões e destaques da vitrine pública.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-md border border-primary bg-primary-soft/50 p-3">
              <div>
                <p className="text-sm font-semibold">Terracota & Oliva</p>
                <p className="text-xs text-muted-foreground">
                  Acolhedor e artesanal (Padrão MesaGo)
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-5 rounded-full bg-primary border border-border" />
                <span className="size-5 rounded-full bg-secondary border border-border" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
