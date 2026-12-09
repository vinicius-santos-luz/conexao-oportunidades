# Plano de testes

- **Unitários.** Normalização, busca e filtros, ordenação, esquema, identificadores, URL, expiração e parsing de favoritos.
- **Integração.** Catálogo com URL, combinação de pesquisa e filtros, limpeza, detalhes oficiais e armazenamento corrompido.
- **Navegador.** Home, pesquisa, detalhes, favoritos persistentes e bloqueados, validação do destino dos links sem navegar ao terceiro, fallback de compartilhamento, teclado, histórico, vazio e 404.
- **Responsividade.** Verificar overflow em oito rotas a 320, 375, 768, 1024 e 1440 px.
- **Acessibilidade.** Aplicar axe a oito rotas e verificar foco via teclado. A avaliação com leitores de tela e pessoas usuárias pertence à validação posterior.
- **Qualidade.** npm ci, formatação, lint, typecheck, build, audit e estado Git.

Use o [relatório técnico](IMPLEMENTATION_REPORT.md) para consultar resultados observados.
