import type { OrderStatus } from "./types";

const brlFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/**
 * Formats an integer amount in cents to Brazilian Real (e.g. 3690 -> "R$ 36,90").
 */
export function formatBRL(cents: number): string {
  return brlFormatter.format(cents / 100);
}

export interface StatusMeta {
  label: string;
  tone: "primary" | "warning" | "success" | "error";
}

export const ORDER_STATUS_META: Record<OrderStatus, StatusMeta> = {
  received: { label: "Recebido", tone: "primary" },
  preparing: { label: "Em preparação", tone: "warning" },
  completed: { label: "Concluído", tone: "success" },
  cancelled: { label: "Cancelado", tone: "error" },
};
