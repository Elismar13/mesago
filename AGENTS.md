<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## MesaGo — AI-Driven Development Guide

- **Architecture**: Feature-first App Router structure. Keep `src/app/` routes thin; place domain logic and UI slices in `src/features/<domain>/`, shared domain models in `src/domain/`, and reusable brand components in `src/components/shared/`.
- **Component Framework**: `shadcn/ui` (`base-nova` style, Tailwind v4 CSS variables in `src/app/globals.css`). Always compose from `src/components/ui/` before creating custom primitives.
- **Design System**: Follow `docs/design-system.md` (Warm Cream `#F8F5EF`, MesaGo Orange `#E76F36`, Deep Green `#26352E`, Alata + Instrument Sans + Spline Sans Mono).
- **Copy & Formatting**: UI copy is in `pt-BR` (sentence case, clear action verbs). Format currency with `formatBRL()` and apply `tabular-nums` to prices, counters, and `#MG-XXXX` order codes.
- **Docs**: See `docs/architecture.md`, `docs/design-system.md`, and `docs/ai-workflow.md`.
