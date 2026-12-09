# Relatório de implementação — Conexão Oportunidades

**Data de referência:** 8 de dezembro de 2026.

**Escopo:** demonstração local do projeto acadêmico independente.

## Resumo executivo

O MVP reúne oito entradas com fontes oficiais nas sete categorias e uma bolsa fictícia sinalizada, com prazo ilustrativo. A pessoa pode buscar por texto, combinar filtros compartilháveis por URL, consultar requisitos e datas, abrir a fonte, salvar favoritos e compartilhar uma página. Há sete guias de carreira e páginas sobre o projeto, privacidade e erro.

A plataforma não intermedeia inscrições. A disponibilidade das vagas individuais varia nas vitrines externas. As condições consultadas estão no [registro de fontes](../product/SOURCES.md).

## Arquitetura e estrutura entregues

| Local                      | Entrega                                                                             |
| -------------------------- | ----------------------------------------------------------------------------------- |
| `src/app/`                 | App Router, páginas em português, layout, identidade própria e estilos responsivos  |
| `src/modules/`             | Domínio de oportunidades, validação, repositório, pesquisa, orientações e favoritos |
| `src/data/`                | Catálogo local curado e validado                                                    |
| `scripts/serve.mjs`        | Servidor estático de demonstração em loopback, 404 e headers de segurança           |
| `tests/`                   | Suítes unitária, de integração, de navegador e axe                                  |
| `.github/workflows/ci.yml` | Instalação determinística e verificações de qualidade, incluindo build e E2E        |
| `docs/`                    | Arquitetura e ADRs, produto, ameaças, validação e materiais acadêmicos              |

O monólito modular exporta HTML estático e gera antecipadamente as páginas de detalhes. Busca e favoritos são processados no navegador. O repositório de leitura isola a fonte local para futura migração. Favoritos persistem somente como IDs no navegador, com fallback em memória. O projeto usa tipografia de sistema e SVG próprio. Consulte a [arquitetura e os ADRs](../architecture/ARCHITECTURE.md).

## Versões observadas

| Camada            | Versões                                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ambiente          | Node 24.21.0, npm 11.19.0, Git 2.53.0                                                                                                                |
| Aplicação         | Next.js 16.5.1, React e React DOM 19.3.1, Lucide React 1.89.0                                                                                        |
| Estilos e tipagem | Tailwind CSS e @tailwindcss/postcss 4.3.5, TypeScript 6.0.3, @types/node 24.19.4, @types/react 19.3.3, @types/react-dom 19.3.0                       |
| Qualidade         | ESLint 9.39.5, eslint-config-next 16.5.1, Prettier 3.10.2                                                                                            |
| Testes            | Vitest 5.1.2, Testing Library React 16.3.3 e user-event 14.6.14, jsdom 31.0.1, Playwright 1.65.2, @axe-core/playwright 4.14.1, Chromium 159.0.8154.6 |

O ESLint 9 tem aviso de fim de suporte. A versão foi resolvida dentro do intervalo aceito pelos plugins React, import e JSX accessibility da configuração do Next.js.

## Executar a demonstração

```bash
nvm use
npm ci
npm run build
npm start
```

Abra [localhost:3000](http://localhost:3000) ou use `npm run dev` durante alterações locais.

## Verificações

| Verificação                          | Resultado                                                                                                                                                                              |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Instalação pelo lockfile             | `npm ci --offline` concluiu com pacotes em cache                                                                                                                                       |
| Formatação, lint, TypeScript e build | Concluídos localmente. Exportação estática com cerca de 1,7 MiB em out/.                                                                                                               |
| Testes unitários                     | 10 aprovados                                                                                                                                                                           |
| Testes de integração                 | 4 aprovados                                                                                                                                                                            |
| Playwright                           | 18 aprovados. Total final de 32 testes aprovados, 0 reprovados e 0 ignorados.                                                                                                          |
| npm audit                            | 0 vulnerabilidades conhecidas reportadas pelo registro consultado                                                                                                                      |
| Acessibilidade                       | Zero violações detectadas pelo axe em oito rotas. Skip link e foco no conteúdo confirmados pelo teclado.                                                                               |
| Responsividade                       | Oito rotas sem overflow horizontal em 320, 375, 768, 1024 e 1440 px.                                                                                                                   |
| Inspeção visual                      | Home a 1440 px, catálogo a 375 px e detalhes a 1024 px inspecionados no Chromium.                                                                                                      |
| Privacidade e segurança              | Headers conferidos por HTTP. Sem padrões de chaves privadas e tokens conhecidos na revisão local. As rotas inspecionadas não dispararam requisições externas durante seu carregamento. |
| Git                                  | Revisão local do MVP antes da publicação inicial                                                                                                                                       |

O plano usa WCAG 2.2 AA como alvo técnico. A avaliação com leitor de tela, dispositivos físicos, outros motores de navegador e pessoas usuárias está pendente. As integrações de área de transferência e Web Share foram exercitadas com suporte simulado, e o fallback de cópia manual foi exercitado no Chromium. O teste do WhatsApp verificou o endereço gerado sem enviar mensagens. O resultado da CI hospedada fica associado ao commit na aba Actions do GitHub.

## Limitações, riscos e próximos passos

- **Curadoria.** Revisão manual e necessidade de recompilar para atualizar o catálogo. Verificar as fontes antes da apresentação.
- **Demonstração local.** Links compartilhados a partir de localhost são úteis para demonstrar a ação no mesmo ambiente. Distribuição pública depende de autorização e hospedagem.
- **Segurança.** A política de conteúdo local aceita scripts e estilos inline usados no export do Next. A hospedagem futura deverá aplicar headers equivalentes e rever a política. [Modelo de ameaças](../security/THREAT_MODEL.md)
- **Planejado.** Banco de dados, administração, autenticação e curadoria automatizada estão nas fases seguintes. [Roadmap](../product/ROADMAP.md)
- **Validação institucional.** Agendamento, entrevista, capacitação, participação comunitária, avaliação de usabilidade e eventual parceria dependem da instituição e das autorizações aplicáveis. Nenhuma dessas atividades foi registrada como concluída.

## Checklist da apresentação

- [ ] Confirmar data, formato e autorização com a instituição.
- [ ] Revisar fontes e confirmar que a demonstração funciona no aparelho de apresentação.
- [ ] Separar a proposta institucional e o roteiro de oito minutos.
- [ ] Discutir categorias prioritárias e responsável pela manutenção.
- [ ] Combinar autorização e método para uma futura validação com participantes.

[Roteiro de demonstração](../academic/DEMONSTRATION_SCRIPT.md) · [Proposta institucional](../academic/PROJECT_PROPOSAL.md) · [Protocolo de validação](VALIDATION_PROTOCOL.md)
