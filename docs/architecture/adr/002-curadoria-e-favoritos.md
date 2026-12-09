# ADR 002 — Curadoria local e favoritos no navegador

**Estado:** adotado no MVP.

## Decisão

Validar o JSON no carregamento pelo repositório. Registrar a disponibilidade que a evidência sustenta e usar `unverified` quando a vitrine ou página não confirma inscrições. Favoritos usam IDs locais e degradam para memória diante de falhas de armazenamento.

## Consequências

A fonte pode mudar após a data de verificação. Favoritos permanecem por origem e perfil do navegador. A revisão dos dados é manual.
