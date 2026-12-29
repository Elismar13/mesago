# MesaGo — Design System & Tokens

Referência derivada do projeto Stitch **MesaGo Plataforma SaaS Alimentícia** (`DESIGN.md`).

## Cores Principais

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--background` (`surface`) | `#F8F5EF` | Fundo creme acolhedor de páginas |
| `--card` (`surface-card`) | `#FFFFFF` | Cartões, tabelas e painéis |
| `--muted` (`surface-muted`) | `#F3F0EA` | Cabeçalhos de tabela e superfícies secundárias |
| `--primary` | `#E76F36` | Laranja MesaGo (CTAs de vitrine, destaques, badges numéricos) |
| `--primary-foreground` | `#101E18` | Texto escuro sobre Laranja MesaGo (contraste WCAG AA) |
| `--secondary` | `#26352E` | Verde Escuro (ações de alta ênfase, navegação ativa) |
| `--secondary-foreground` | `#FFFFFF` | Texto branco sobre Verde Escuro |
| `--border` (`outline-subtle`) | `#E5E2DC` | Bordas sutis para hierarquia sem sombras pesadas |

## Status Semânticos

- **Sucesso (`--success` / `--success-soft`)**: `#1E7E4E` / `#E3F5EA` (Loja publicada, Concluído)
- **Alerta (`--warning` / `--warning-soft`)**: `#D97706` / `#FFEDE3` (Em preparação)
- **Erro (`--destructive` / `--error-soft`)**: `#C8372D` / `#FFEDEA` (Cancelado, validação)

## Tipografia (`next/font/google`)

- **`font-heading` (`Alata`)**: Títulos de página (`display-lg`, `headline-lg`, `headline-md`).
- **`font-sans` (`Instrument Sans`)**: Textos funcionais, rótulos, botões e tabelas.
- **`font-mono` (`Spline Sans Mono`)**: Códigos de pedido (`#MG-1048`), horários e valores tabulares (`tabular-nums`).

## Formas e Espaçamento

- Raio padrão (`--radius`): `12px` (botões e inputs)
- Cartões (`rounded-lg` / `16px`), banners (`rounded-2xl` / `24px`), pílulas (`rounded-full`)
- Sidebar desktop fixa de `256px` (`w-64`), área principal até `1280px` (`max-w-7xl`).
