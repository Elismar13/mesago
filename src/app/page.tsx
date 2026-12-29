import Link from "next/link";
import {
  ArrowRight,
  LayoutDashboard,
  LogIn,
  Sparkles,
  Store,
} from "lucide-react";
import { BrandMark } from "@/components/shared/brand-mark";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DEMO_STORE } from "@/domain/mock-data";

const WORKSPACE_ROUTES = [
  {
    href: "/admin",
    title: "Painel administrativo",
    description:
      "KPIs do dia, atalhos rápidos, pedidos recentes, produtos, categorias e personalização.",
    icon: LayoutDashboard,
    badge: "Lojista",
  },
  {
    href: `/loja/${DEMO_STORE.slug}`,
    title: "Prévia da loja pública",
    description:
      "Vitrine da Forneria Bela Vista com filtros de categoria, cardápio e sacola interativa.",
    icon: Store,
    badge: "Vitrine",
  },
  {
    href: "/auth",
    title: "Autenticação",
    description:
      "Fluxo de entrada e criação de conta para novos estabelecimentos.",
    icon: LogIn,
    badge: "Acesso",
  },
  {
    href: "/onboarding",
    title: "Onboarding em 6 etapas",
    description:
      "Wizard guiado para configurar nome, contato, imagens, paleta e entrega.",
    icon: Sparkles,
    badge: "Wizard",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <BrandMark href="/" subtitle="Seu negócio, sua loja, suas vendas." />
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" render={<Link href="/auth" />}>
              Entrar
            </Button>
            <Button size="sm" render={<Link href="/admin" />}>
              Abrir painel
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 space-y-10">
        <section className="space-y-4 max-w-2xl">
          <StatusBadge label="Base Next.js + shadcn/ui pronta" tone="success" />
          <h1 className="font-heading text-3xl sm:text-[40px] leading-[1.15] text-foreground">
            Seu negócio, sua loja, suas vendas.
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Estrutura inicial do <strong>MesaGo</strong> configurada para
            desenvolvimento orientado a IA com App Router, tokens semânticos do
            Stitch e componentes <strong>shadcn/ui</strong>.
          </p>
        </section>

        <section
          aria-label="Módulos iniciais"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {WORKSPACE_ROUTES.map((route) => {
            const Icon = route.icon;
            return (
              <Link key={route.href} href={route.href} className="group">
                <Card className="h-full border-border bg-card shadow-none group-hover:border-primary transition-colors">
                  <CardHeader className="flex flex-row items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-md bg-primary-soft text-on-primary-soft">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <CardTitle className="font-heading text-lg">
                          {route.title}
                        </CardTitle>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {route.href}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className="size-4 text-muted-foreground group-hover:text-primary transition-colors"
                      aria-hidden="true"
                    />
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">
                      {route.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </section>
      </main>
    </div>
  );
}
