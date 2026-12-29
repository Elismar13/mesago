import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatBRL } from "@/domain/format";
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from "@/domain/mock-data";

export const metadata: Metadata = {
  title: "Produtos",
};

export default function AdminProductsPage() {
  const categoryMap = new Map(DEMO_CATEGORIES.map((c) => [c.id, c.name]));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl sm:text-[28px] text-foreground">
            Catálogo de produtos
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Gerencie itens, preços e disponibilidade no cardápio.
          </p>
        </div>

        <Button>
          <Plus className="size-4" aria-hidden="true" />
          Novo produto
        </Button>
      </div>

      <Card className="border-border bg-card shadow-none overflow-hidden py-0">
        <Table>
          <TableHeader className="bg-muted/70">
            <TableRow>
              <TableHead className="px-5">Produto</TableHead>
              <TableHead className="px-5">Categoria</TableHead>
              <TableHead className="px-5">Preço</TableHead>
              <TableHead className="px-5">Disponibilidade</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {DEMO_PRODUCTS.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="px-5 py-3.5">
                  <p className="text-sm font-medium text-foreground">
                    {product.name}
                  </p>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {product.description}
                  </p>
                </TableCell>
                <TableCell className="px-5 py-3.5 text-sm text-muted-foreground">
                  {categoryMap.get(product.categoryId) ?? "Geral"}
                </TableCell>
                <TableCell className="px-5 py-3.5 text-sm font-medium tabular-nums">
                  {formatBRL(product.priceCents)}
                </TableCell>
                <TableCell className="px-5 py-3.5">
                  <StatusBadge
                    label={product.isAvailable ? "Disponível" : "Esgotado"}
                    tone={product.isAvailable ? "success" : "error"}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
