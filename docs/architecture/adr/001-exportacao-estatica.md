# ADR 001 — Exportar páginas estáticas

**Estado:** adotado no MVP.

## Contexto

A demonstração deve funcionar sem infraestrutura externa, com poucas dependências em runtime.

## Decisão

Usar `output: "export"`, URLs com barra final e `generateStaticParams` para detalhes. O servidor de demonstração entrega `404.html` com HTTP 404 e aplica headers. A busca usa o navegador e recebe parâmetros da URL após hidratação.

## Consequências

A curadoria muda com nova compilação. Um host externo deverá oferecer regras equivalentes para diretórios, erros e headers. A fase administrativa exigirá reavaliar a exportação estática.
