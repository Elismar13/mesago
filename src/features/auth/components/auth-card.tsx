"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DEMO_STORE } from "@/domain/mock-data";

const BENEFITS = [
  "Sem taxa por pedido",
  "Pedidos via WhatsApp",
  "Pronto para celular",
];

export function AuthScreen() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-background">
      {/* Left editorial panel */}
      <div className="flex flex-col justify-between bg-secondary text-secondary-foreground p-6 sm:p-10 lg:p-14">
        <div className="space-y-8">
          <BrandMark
            href="/"
            subtitle="Seu negócio, sua loja, suas vendas."
            className="[&_span]:text-secondary-foreground"
          />

          <div className="space-y-4 max-w-md pt-4">
            <h1 className="font-heading text-3xl sm:text-[40px] leading-[1.15]">
              Sua loja virtual pronta em minutos.
            </h1>
            <p className="text-sm sm:text-base text-secondary-foreground/80 leading-relaxed">
              Crie seu cardápio digital, personalize com a identidade do seu
              estabelecimento e receba pedidos direto no WhatsApp, sem
              complicação técnica.
            </p>
          </div>

          <ul className="space-y-3 text-base">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2.5">
                <CheckCircle2
                  className="size-5 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 rounded-xl border border-white/15 bg-white/5 p-4 max-w-md">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold">{DEMO_STORE.name}</p>
              <p className="font-mono text-xs text-secondary-foreground/75">
                {DEMO_STORE.subdomain}
              </p>
            </div>
            <StatusBadge label="Ativa" tone="success" />
          </div>
        </div>
      </div>

      {/* Right auth card */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <Card className="w-full max-w-md border-border bg-card shadow-none">
          <CardHeader>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-muted mb-4">
                <TabsTrigger value="login">Entrar</TabsTrigger>
                <TabsTrigger value="register">Criar conta</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4">
                <div>
                  <CardTitle className="font-heading text-2xl">
                    Bem-vindo de volta
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Acesse o painel da sua loja para gerenciar produtos e
                    pedidos.
                  </CardDescription>
                </div>

                <form className="space-y-4" action="/admin">
                  <div className="space-y-1.5">
                    <Label htmlFor="login-email">E-mail</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="contato@forneria.com.br"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="login-password">Senha</Label>
                      <Link
                        href="/auth"
                        className="text-xs font-medium text-muted-foreground hover:text-foreground"
                      >
                        Esqueci minha senha
                      </Link>
                    </div>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-10"
                    render={<Link href="/admin" />}
                  >
                    <span>Entrar no painel</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register" className="space-y-4">
                <div>
                  <CardTitle className="font-heading text-2xl">
                    Crie sua conta grátis
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Cadastre seu estabelecimento e configure sua vitrine em
                    poucos passos.
                  </CardDescription>
                </div>

                <form className="space-y-4" action="/onboarding">
                  <div className="space-y-1.5">
                    <Label htmlFor="register-name">Seu nome</Label>
                    <Input
                      id="register-name"
                      type="text"
                      placeholder="Ex.: Mariana Costa"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="register-email">E-mail</Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="contato@forneria.com.br"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="register-password">Senha</Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="Mínimo de 8 caracteres"
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="secondary"
                    className="w-full h-10"
                    render={<Link href="/onboarding" />}
                  >
                    <span>Criar conta e configurar loja</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardHeader>
          <CardContent className="pt-0" />
        </Card>
      </div>
    </div>
  );
}
