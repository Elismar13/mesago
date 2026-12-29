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
import { Switch } from "@/components/ui/switch";
import { formatBRL } from "@/domain/format";
import { DEMO_STORE } from "@/domain/mock-data";

export const metadata: Metadata = {
  title: "Configurações",
};

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl sm:text-[28px] text-foreground">
            Entrega e WhatsApp
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure taxas, modalidades de atendimento e recebimento de pedidos.
          </p>
        </div>

        <Button variant="secondary">
          <Save className="size-4" aria-hidden="true" />
          Salvar configurações
        </Button>
      </div>

      <Card className="border-border bg-card shadow-none max-w-2xl">
        <CardHeader>
          <CardTitle className="font-heading text-lg">
            Atendimento e taxas
          </CardTitle>
          <CardDescription>
            Valores exibidos ao cliente na finalização do pedido.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">Loja aberta para pedidos</p>
              <p className="text-xs text-muted-foreground">
                Permite que clientes adicionem itens e enviem pedidos.
              </p>
            </div>
            <Switch defaultChecked={DEMO_STORE.isPublished} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="whatsapp">WhatsApp comercial</Label>
              <Input id="whatsapp" defaultValue={DEMO_STORE.whatsapp} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="hours">Horário de funcionamento</Label>
              <Input id="hours" defaultValue={DEMO_STORE.openingHours} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="delivery-fee">Taxa de entrega padrão</Label>
              <Input
                id="delivery-fee"
                defaultValue={formatBRL(DEMO_STORE.deliveryFeeCents)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="min-order">Pedido mínimo</Label>
              <Input
                id="min-order"
                defaultValue={formatBRL(DEMO_STORE.minOrderCents)}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
