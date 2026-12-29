import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from "@/domain/mock-data";

export const metadata: Metadata = {
  title: "Categorias",
};

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl sm:text-[28px] text-foreground">
            Categorias
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Organize seu cardápio em seções fáceis de navegar no celular.
          </p>
        </div>

        <Button>
          <Plus className="size-4" aria-hidden="true" />
          Nova categoria
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {DEMO_CATEGORIES.map((category) => {
          const count = DEMO_PRODUCTS.filter(
            (p) => p.categoryId === category.id
          ).length;

          return (
            <Card key={category.id} className="border-border bg-card shadow-none">
              <CardHeader className="flex flex-row items-start justify-between gap-2">
                <div>
                  <CardTitle className="font-heading text-lg">
                    {category.name}
                  </CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </div>
                <StatusBadge
                  label={category.isActive ? "Ativa" : "Oculta"}
                  tone={category.isActive ? "success" : "warning"}
                />
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {count} {count === 1 ? "produto vinculado" : "produtos vinculados"}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
