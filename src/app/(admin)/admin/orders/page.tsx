import type { Metadata } from "next";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBRL, ORDER_STATUS_META } from "@/domain/format";
import { DEMO_ORDERS } from "@/domain/mock-data";

export const metadata: Metadata = {
  title: "Pedidos",
};

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl sm:text-[28px] text-foreground">
          Pedidos recebidos
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Acompanhe e atualize o andamento dos pedidos da sua loja.
        </p>
      </div>

      <Card className="border-border bg-card shadow-none overflow-hidden py-0">
        <Table>
          <TableHeader className="bg-muted/70">
            <TableRow>
              <TableHead className="px-5">Pedido</TableHead>
              <TableHead className="px-5">Horário</TableHead>
              <TableHead className="px-5">Cliente</TableHead>
              <TableHead className="px-5">Modalidade</TableHead>
              <TableHead className="px-5">Total</TableHead>
              <TableHead className="px-5">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {DEMO_ORDERS.map((order) => {
              const status = ORDER_STATUS_META[order.status];
              return (
                <TableRow key={order.id}>
                  <TableCell className="px-5 py-3.5 font-mono text-xs font-medium tabular-nums">
                    {order.code}
                  </TableCell>
                  <TableCell className="px-5 py-3.5 font-mono text-xs text-muted-foreground tabular-nums">
                    {order.createdAtLabel}
                  </TableCell>
                  <TableCell className="px-5 py-3.5">
                    <p className="text-sm font-medium">{order.customerName}</p>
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
                    <StatusBadge label={status.label} tone={status.tone} />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
