# Modelo de ameaças

## Escopo

A superfície inclui arquivos estáticos, busca e filtros na URL, favoritos locais, links de curadoria e compartilhamento iniciado pelo visitante. As referências de revisão são [OWASP Top 10](https://owasp.org/www-project-top-ten/), [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) e [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm). Esta é uma avaliação técnica do MVP.

| Ameaça                                        | Controle                                                                                      | Risco residual                                                                                                |
| --------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Injeção via texto e pesquisa                  | Escape do React, sem HTML injetado, filtros enum e busca textual local                        | Parâmetros pesquisados podem aparecer no histórico                                                            |
| Link malicioso ou desatualizado               | HTTPS sem credenciais, verificação editorial, fonte explícita e política de referrer          | HTTPS não atesta identidade; fonte pode redirecionar ou alterar ofertas                                       |
| Corrupção ou bloqueio de favoritos            | Validação de IDs e fallback de sessão em memória                                              | Dados podem ser perdidos ao fechar a página ou limpar o navegador                                             |
| Carregamento indevido de conteúdo e embedding | CSP, nosniff, proteção contra frames, política de permissões e sem referrer no servidor local | CSP atual admite scripts e estilos inline usados pelo export do Next; reproduzir headers em futura hospedagem |
| Dependência vulnerável                        | Lockfile, npm ci, npm audit e dependências diretas limitadas                                  | Auditoria depende de avisos conhecidos e da data da execução                                                  |
| Exposição de dados                            | Sem formulários de cadastro, analytics ou transmissão de favoritos                            | Navegação e compartilhamento externos seguem políticas de terceiros                                           |

Um deploy futuro precisa de revisão do modelo, TLS e headers equivalentes. O servidor atual está restrito a loopback.
