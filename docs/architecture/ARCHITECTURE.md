# Arquitetura

O MVP usa um monólito modular em um único projeto Next.js App Router com exportação estática. Server Components geram as páginas informativas e de detalhes, e o catálogo e os controles interativos são Client Components. O navegador não consulta APIs nem baixa fontes ou imagens remotas. A ilustração da home é um SVG original.

## Fluxo

`opportunities.json` → validação do domínio → repositório local → rotas e componentes. No navegador, a busca e os filtros usam dados do catálogo e mantêm o estado na URL. Favoritos guardam uma lista local de identificadores. O compartilhamento é acionado pelo visitante.

## Modelo

`Opportunity` exige localidade, experiência, público e instruções para que a interface permaneça consistente. `sourceUrl` e `lastVerifiedAt` são obrigatórios para registros reais e ausentes em exemplos. Uma fonte oficial também pode ser uma vitrine ou um serviço. O status informa o estado do registro, e o prazo, quando existe, é avaliado pelo calendário de São Paulo. Datas usam ISO 8601 sem horário. Um prazo em exemplo é ilustrativo. O estado efetivo de uma listagem com prazo passado é encerrado.

## Migração

Uma etapa futura deve introduzir leitura assíncrona e um adaptador PostgreSQL com restrições para IDs, slugs, enums e datas. O repositório atual isola o JSON. Valide os dados antes da importação, preserve IDs e slugs para manter favoritos e URLs, teste o contrato do adaptador e revise a estratégia de renderização para conteúdo atualizado. Mantenha autenticação e escrita editorial em módulo administrativo próprio.

- [ADR 001](adr/001-exportacao-estatica.md)
- [ADR 002](adr/002-curadoria-e-favoritos.md)
