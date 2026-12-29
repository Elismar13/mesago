"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Minus, Phone, Plus, ShoppingBag, Clock } from "lucide-react";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { formatBRL } from "@/domain/format";
import {
  DEMO_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_STORE,
} from "@/domain/mock-data";
import type { CartItem, Product } from "@/domain/types";
import { cn } from "@/lib/utils";

export function StorefrontView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [cart, setCart] = useState<CartItem[]>([
    { product: DEMO_PRODUCTS[0], quantity: 1 },
    { product: DEMO_PRODUCTS[2], quantity: 1 },
  ]);

  const visibleProducts =
    selectedCategory === "all"
      ? DEMO_PRODUCTS
      : DEMO_PRODUCTS.filter((p) => p.categoryId === selectedCategory);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotalCents = cart.reduce(
    (acc, item) => acc + item.product.priceCents * item.quantity,
    0
  );

  function addToCart(product: Product) {
    if (!product.isAvailable) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function updateQuantity(productId: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24 lg:pb-12">
      {/* Top preview bar */}
      <div className="border-b border-border bg-card">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar ao painel
          </Link>

          <Sheet>
            <SheetTrigger
              render={
                <Button variant="secondary" size="sm" className="gap-2" />
              }
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              <span>Sacola</span>
              <Badge className="h-5 min-w-5 rounded-full bg-primary text-primary-foreground px-1.5 font-mono text-[11px] tabular-nums">
                {totalItems}
              </Badge>
            </SheetTrigger>
            <SheetContent className="flex flex-col bg-card">
              <SheetHeader>
                <SheetTitle className="font-heading text-xl">
                  Sua sacola
                </SheetTitle>
                <SheetDescription>
                  Revise os itens antes de enviar o pedido para o WhatsApp da
                  loja.
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto space-y-3 py-4">
                {cart.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Sua sacola está vazia. Adicione itens do cardápio para
                    continuar.
                  </p>
                ) : (
                  cart.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border p-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-muted-foreground tabular-nums">
                          {formatBRL(product.priceCents * quantity)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Button
                          variant="outline"
                          size="icon-xs"
                          aria-label={`Remover ${product.name}`}
                          onClick={() => updateQuantity(product.id, -1)}
                        >
                          <Minus className="size-3" />
                        </Button>
                        <span className="w-5 text-center font-mono text-xs tabular-nums">
                          {quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon-xs"
                          aria-label={`Adicionar ${product.name}`}
                          onClick={() => updateQuantity(product.id, 1)}
                        >
                          <Plus className="size-3" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <SheetFooter className="border-t border-border pt-4 space-y-3">
                <div className="w-full flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold tabular-nums">
                    {formatBRL(subtotalCents)}
                  </span>
                </div>
                <Button className="w-full h-10" disabled={cart.length === 0}>
                  Finalizar pedido
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Store header banner */}
      <div className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
        <Card className="border-border bg-card shadow-none rounded-2xl overflow-hidden">
          <div className="h-32 sm:h-44 bg-secondary relative flex items-end p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 w-full">
              <div className="text-secondary-foreground space-y-1">
                <StatusBadge label="Aberta agora" tone="success" />
                <h1 className="font-heading text-2xl sm:text-3xl pt-1">
                  {DEMO_STORE.name}
                </h1>
              </div>
              <span className="font-mono text-xs text-secondary-foreground/80">
                {DEMO_STORE.subdomain}
              </span>
            </div>
          </div>
          <CardContent className="pt-5 space-y-4">
            <p className="text-sm text-muted-foreground max-w-2xl">
              {DEMO_STORE.description}
            </p>
            <Separator />
            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5 text-secondary" aria-hidden="true" />
                {DEMO_STORE.openingHours}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-secondary" aria-hidden="true" />
                {DEMO_STORE.address}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Phone className="size-3.5 text-secondary" aria-hidden="true" />
                {DEMO_STORE.whatsapp}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Category pills */}
        <div
          role="tablist"
          aria-label="Categorias do cardápio"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
              selectedCategory === "all"
                ? "bg-secondary text-secondary-foreground"
                : "bg-card border border-border text-foreground hover:bg-muted"
            )}
          >
            Todos
          </button>
          {DEMO_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                selectedCategory === category.id
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-card border border-border text-foreground hover:bg-muted"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {visibleProducts.map((product) => (
            <Card
              key={product.id}
              className="border-border bg-card shadow-none flex flex-col justify-between"
            >
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="font-sans text-base font-semibold">
                    {product.name}
                  </CardTitle>
                  {!product.isAvailable ? (
                    <StatusBadge label="Esgotado" tone="error" />
                  ) : null}
                </div>
                <CardDescription className="text-xs leading-relaxed">
                  {product.description}
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex items-center justify-between pt-2">
                <span className="font-semibold text-base tabular-nums">
                  {formatBRL(product.priceCents)}
                </span>
                <Button
                  size="sm"
                  disabled={!product.isAvailable}
                  onClick={() => addToCart(product)}
                >
                  <Plus className="size-4" aria-hidden="true" />
                  {product.isAvailable ? "Adicionar" : "Esgotado"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
