# MesaGo — Arquitetura Next.js (App Router)

Este projeto segue uma arquitetura **feature-first** orientada a domínio, desenhada para desenvolvimento assistido por IA com limites claros entre rotas, regras de negócio, componentes de interface (`shadcn/ui`) e dados.

## Estrutura de Pastas

```text
src/
├── app/                        # Rotas e layouts do Next.js App Router (camada fina)
│   ├── (admin)/admin/          # Painel do lojista (layout com sidebar 256px + mobile sheet)
│   │   ├── page.tsx            # Visão geral (KPIs, atalhos rápidos, pedidos recentes)
│   │   ├── orders/page.tsx     # Gestão de pedidos
│   │   ├── products/page.tsx   # Catálogo de produtos
│   │   ├── categories/page.tsx # Categorias do cardápio
│   │   ├── customization/page.tsx # Logotipo, banner, cores e contato
│   │   └── settings/page.tsx   # Entrega, retirada e WhatsApp
│   ├── (auth)/auth/page.tsx    # Autenticação (Entrar / Criar conta)
│   ├── (onboarding)/onboarding/page.tsx # Wizard de 6 etapas do estabelecimento
│   ├── (storefront)/loja/[slug]/page.tsx # Vitrine pública + sacola
│   ├── globals.css             # Tokens MesaGo + variáveis CSS shadcn/ui (Tailwind v4)
│   ├── layout.tsx              # RootLayout com Alata, Instrument Sans e Spline Sans Mono
│   └── page.tsx                # Hub inicial MesaGo
├── components/
│   ├── ui/                     # Primitivos shadcn/ui (Base UI + Tailwind v4)
│   └── shared/                 # Componentes compostos reutilizáveis da marca MesaGo
├── domain/                     # Tipos de domínio, formatadores e dados iniciais (seed)
│   ├── types.ts                # Entidades: Store, Category, Product, Order, CartItem
│   ├── format.ts               # Formatação BRL, códigos (#MG-XXXX) e metadados de status
│   └── mock-data.ts            # Dados de exemplo (Forneria Bela Vista)
├── features/                   # Fatias verticais por domínio de negócio
│   ├── admin/                  # Sidebar, KPIs, tabelas e formulários do painel
│   ├── auth/                   # Formulários de login e cadastro
│   ├── onboarding/             # Etapas e estado do wizard de criação de loja
│   └── storefront/             # Cabeçalho da loja, filtro de categorias, cardápio e sacola
└── lib/
    └── utils.ts                # Utilitário cn() do shadcn/ui
```

## Princípios de Fronteira

1. **Rotas finas (`src/app/**`)**: arquivos `page.tsx` e `layout.tsx` apenas compõem dados/serviços e renderizam componentes de `src/features/*`.
2. **UI pura vs. Domínio**: `src/components/ui/*` contém apenas primitivos `shadcn/ui` sem regra de negócio do MesaGo.
3. **Dados fora do JSX**: listas de categorias, produtos, pedidos e configurações vivem em `src/domain/` ou `src/features/*/data/`, nunca embutidos diretamente nos componentes visuais.
4. **Server Components por padrão**: use `"use client"` apenas em folhas interativas (filtros, modais, formulários, sacola).
