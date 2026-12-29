# Guia de Desenvolvimento Orientado a IA — MesaGo

Este documento define as convenções para agentes de IA e desenvolvedores trabalhando neste repositório.

## Checklist Antes de Codificar

1. **Verifique a documentação do Next.js instalada**: consulte `node_modules/next/dist/docs/` para assinaturas atualizadas (`LayoutProps`, `PageProps`, App Router).
2. **Use primitivos `shadcn/ui`**: antes de criar qualquer botão, input, card, badge, tabela ou modal, verifique `src/components/ui/`. Para adicionar novos componentes:
   ```bash
   npx shadcn@latest add <componente>
   ```
   *(Atenção: caso o gerador crie `import { cn } from "cn"`, ajuste para `@/lib/utils`.)*
3. **Respeite os tokens do MesaGo**: evite cores hexadecimais hardcoded; prefira classes semânticas (`bg-primary`, `text-secondary`, `bg-success-soft`, `border-border`, `font-heading`, `font-mono tabular-nums`).

## Padrões de Código e Copy

- **Idioma da interface**: Português do Brasil (`pt-BR`), tom direto e acolhedor, sentence case em títulos e botões.
- **Ações com verbos claros**: nomeie o resultado (`Publicar loja`, `Adicionar produto`, `Finalizar pedido`), nunca apenas `OK` ou `Enviar`.
- **Moeda e números**: use `formatBRL()` de `src/domain/format.ts` e aplique `tabular-nums` em preços, contadores e códigos `#MG-XXXX`.
- **Validação final**: após alterações, execute `npm run lint` e `npm run build` para garantir tipagem e build limpos.
