"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ExternalLink,
  FolderTree,
  LayoutDashboard,
  Menu,
  Palette,
  ReceiptText,
  Settings,
  UtensilsCrossed,
} from "lucide-react";
import { BrandMark } from "@/components/shared/brand-mark";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { DEMO_STORE } from "@/domain/mock-data";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/admin", label: "Visão geral", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Pedidos", icon: ReceiptText, badge: "4" },
  { href: "/admin/products", label: "Produtos", icon: UtensilsCrossed },
  { href: "/admin/categories", label: "Categorias", icon: FolderTree },
  { href: "/admin/customization", label: "Personalização", icon: Palette },
  { href: "/admin/settings", label: "Configurações", icon: Settings },
];

function SidebarContent({ pathname }: { pathname: string }) {
  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-5">
        <div className="px-2 pt-1">
          <BrandMark href="/admin" subtitle="Painel do lojista" />
        </div>

        <div className="rounded-lg border border-border bg-muted/60 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[15px] font-semibold text-foreground truncate">
              {DEMO_STORE.name}
            </p>
            <StatusBadge
              label={DEMO_STORE.isPublished ? "Ativa" : "Rascunho"}
              tone={DEMO_STORE.isPublished ? "success" : "warning"}
              className="px-2.5 py-0.5 text-xs"
            />
          </div>
          <p className="font-mono text-[13px] text-muted-foreground mt-1 truncate">
            {DEMO_STORE.subdomain}
          </p>
        </div>

        <nav aria-label="Navegação do painel" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center justify-between rounded-md px-3.5 py-3 text-[15px] font-medium transition-colors",
                  isActive
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                {item.badge ? (
                  <Badge className="h-5.5 min-w-5.5 rounded-full bg-primary text-primary-foreground px-1.5 font-mono text-xs tabular-nums">
                    {item.badge}
                  </Badge>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 pt-4">
        <Separator />
        <Link
          href={`/loja/${DEMO_STORE.slug}`}
          className="flex items-center justify-between rounded-md border border-border bg-card px-3.5 py-3 text-[15px] font-semibold text-foreground hover:bg-muted transition-colors"
        >
          <span>Ver loja pública</span>
          <ExternalLink className="size-4 text-muted-foreground" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex bg-background">
      {/* Desktop sidebar (256px) */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-border bg-sidebar">
        <div className="sticky top-0 h-screen">
          <SidebarContent pathname={pathname} />
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card px-4 py-3">
          <BrandMark href="/admin" />
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon" aria-label="Abrir menu" />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0 bg-sidebar">
              <SheetHeader className="sr-only">
                <SheetTitle>Menu do painel</SheetTitle>
              </SheetHeader>
              <SidebarContent pathname={pathname} />
            </SheetContent>
          </Sheet>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
