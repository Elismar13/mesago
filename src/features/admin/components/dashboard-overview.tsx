"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  CreditCard,
  Palette,
  PlusSquare,
  ReceiptText,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatBRL, ORDER_STATUS_META } from "@/domain/format";
import { DEMO_ORDERS, DEMO_STORE } from "@/domain/mock-data";
import type { OrderStatus } from "@/domain/types";

type OrderFilter = "all" | OrderStatus;

const KPI_CARDS = [
  {
    title: "Produtos cadastrados",
    value: "24",
    meta: "21 disponíveis · 3 pausados no momento",
    icon: UtensilsCrossed,
  },
  {
    title: "Total de pedidos recebidos",
    value: "142",
    meta: "18 pedidos hoje · +14% vs. ontem",
    icon: ReceiptText,
  },
  {
    title: "Vendas de hoje",
    value: formatBRL(148690),
    meta: `Ticket médio de ${formatBRL(8260)} por pedido`,
    icon: CreditCard,
  },
];

const QUICK_ACTIONS = [
  {
    href: "/admin/products",
    title: "Cadastrar produto",
    description: "Adicione novos itens ao cardápio",
    icon: PlusSquare,
    tone: "bg-secondary-soft text-on-secondary-soft",
  },
  {
    href: "/admin/customization",
    title: "Personalizar loja",
    description: "Logotipo, banner e cores da marca",
    icon: Palette,
    tone: "bg-primary-soft text-on-primary-soft",
  },
  {
    href: "/admin/settings",
    title: "Entrega e WhatsApp",
    description: "Taxas, horários e número de pedidos",
    icon: Truck,
    tone: "bg-muted text-foreground",
  },
];

export function DashboardOverview() {
  const [filter, setFilter] = useState<OrderFilter>("all");

  const filteredOrders =
    filter === "all"
      ? DEMO_ORDERS
      : DEMO_ORDERS.filter((order) => order.status === filter);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl sm:text-[32px] leading-tight text-foreground">
            Visão geral
          </h1>
          <p className="text-base text-muted-foreground mt-1">
            Acompanhe o desempenho da {DEMO_STORE.name} e os pedidos recentes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <StatusBadge label="Loja publicada" tone="success" />
          <Button
            variant="secondary"
            render={<Link href={`/loja/${DEMO_STORE.slug}`} />}
          >
            Ver loja pública
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <section
        aria-label="Indicadores principais"
        className="grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        {KPI_CARDS.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title} className="border-border bg-card shadow-none">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="font-sans text-sm font-semibold text-muted-foreground">
                  {kpi.title}
                </CardTitle>
                <Icon className="size-5 text-secondary" aria-hidden="true" />
              </CardHeader>
              <CardContent>
                <p className="font-heading text-3xl sm:text-4xl text-foreground tabular-nums">
                  {kpi.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1.5">{kpi.meta}</p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Quick actions */}
      <section aria-label="Acesso rápido" className="space-y-3">
        <h2 className="font-heading text-xl text-foreground">Acesso rápido</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.href}
                href={action.href}
                className="group flex items-center justify-between gap-4 rounded-lg border border-border bg-card p-4 hover:border-primary transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-md ${action.tone}`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-foreground truncate">
                      {action.title}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      {action.description}
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent orders */}
      <section aria-label="Pedidos recentes" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-xl text-foreground">
              Pedidos recentes
            </h2>
            <p className="text-xs text-muted-foreground">
              Últimos pedidos recebidos pela vitrine pública.
            </p>
          </div>

          <Tabs
            value={filter}
            onValueChange={(value) => setFilter(value as OrderFilter)}
          >
            <TabsList className="bg-muted">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="received">Recebidos</TabsTrigger>
              <TabsTrigger value="preparing">Em preparação</TabsTrigger>
              <TabsTrigger value="completed">Concluídos</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <Card className="border-border bg-card shadow-none overflow-hidden py-0">
          <Table>
            <TableHeader className="bg-muted/70">
              <TableRow>
                <TableHead className="px-5">Pedido</TableHead>
                <TableHead className="px-5">Cliente</TableHead>
                <TableHead className="px-5">Modalidade</TableHead>
                <TableHead className="px-5">Total</TableHead>
                <TableHead className="px-5">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => {
                const statusMeta = ORDER_STATUS_META[order.status];
                return (
                  <TableRow key={order.id}>
                    <TableCell className="px-5 py-3.5 font-mono text-xs font-medium tabular-nums">
                      {order.code}
                    </TableCell>
                    <TableCell className="px-5 py-3.5">
                      <p className="text-sm font-medium text-foreground">
                        {order.customerName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.itemsSummary}
                      </p>
                    </TableCell>
                    <TableCell className="px-5 py-3.5 text-sm text-muted-foreground">
                      {order.fulfillment}
                    </TableCell>
                    <TableCell className="px-5 py-3.5 text-sm font-medium tabular-nums">
                      {formatBRL(order.totalCents)}
                    </TableCell>
                    <TableCell className="px-5 py-3.5">
                      <StatusBadge
                        label={statusMeta.label}
                        tone={statusMeta.tone}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      </section>
    </div>
  );
}
