# Conexão Oportunidades

[![CI](https://github.com/vinicius-santos-luz/conexao-oportunidades/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/vinicius-santos-luz/conexao-oportunidades/actions/workflows/ci.yml)

**Tecnologia que aproxima pessoas de oportunidades.**

Projeto acadêmico independente em fase de validação, desenvolvido para Projeto de Extensão I em Sistemas de Informação na Anhanguera, no Programa de Contexto à Comunidade. A apresentação ao Movimento Conexão Favela é uma intenção. A instituição ainda não formalizou parceria.

**Demonstração online:** [conexao-oportunidades.viniciuscruzst.workers.dev](https://conexao-oportunidades.viniciuscruzst.workers.dev/)

## Produto

O projeto investiga de que forma a dispersão de informações dificulta o acesso de jovens de comunidades periféricas a cursos, vagas e programas. O MVP reúne informações e encaminha para as entidades responsáveis por inscrições e processos seletivos.

A aplicação oferece busca insensível a acentos, filtros compartilháveis por URL, páginas de detalhes, favoritos no navegador, compartilhamento e sete guias de orientação profissional. O catálogo inclui canais oficiais e exemplos fictícios sinalizados.

## Executar localmente

Requisitos de desenvolvimento: Node.js 24.21.0 indicado em `.nvmrc`, npm e Git. A instalação inicial baixa pacotes gratuitos. A aplicação usa arquivos locais depois de instalada e só acessa sites externos quando o visitante escolhe abrir um link ou compartilhar.

```bash
nvm use
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para demonstrar a compilação estática:

```bash
npm run build
npm start
```

O servidor de demonstração escuta em loopback. A saída estática fica em `out/`.

## Verificações

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm audit
```

A suíte E2E também compila a aplicação e serve a saída estática na porta 4173. Em uma distribuição Linux sem as bibliotecas do Chromium, instale-as pelo Playwright com `npx playwright install --with-deps chromium` se tiver acesso administrativo.

## Arquitetura e estrutura

Next.js App Router, React, TypeScript estrito, Tailwind CSS e CSS próprio. A camada de domínio valida os dados e um adaptador de leitura fornece o catálogo local. As páginas são pré-renderizadas e busca, favoritos e compartilhamento têm interação no navegador.

| Caminho              | Conteúdo                                              |
| -------------------- | ----------------------------------------------------- |
| `src/app/`           | Rotas, layout e estilos                               |
| `src/modules/`       | Catálogo, favoritos e orientação                      |
| `src/data/`          | Dados de curadoria                                    |
| `src/components/`    | Componentes compartilhados                            |
| `tests/`             | Testes unitários, de integração e de navegador        |
| `docs/`              | Arquitetura, produto, segurança, validação e extensão |
| `scripts/`           | Servidor local com headers de segurança               |
| `.github/workflows/` | Verificações de CI                                    |

## Limitações e continuidade

A curadoria exige revisão manual. Vitrines e serviços oficiais são portas de entrada, e podem alterar condições ou exigir cadastro próprio. O catálogo inclui um exemplo fictício de bolsa com prazo ilustrativo. A versão online é uma demonstração do MVP. A exportação estática exige hospedagem com suporte a rotas por diretório, página 404 e headers de segurança.

- [Arquitetura](docs/architecture/ARCHITECTURE.md)
- [Roadmap](docs/product/ROADMAP.md)
- [Registro de fontes](docs/product/SOURCES.md)
- [Roteiro de demonstração](docs/academic/DEMONSTRATION_SCRIPT.md)
- [Relatório técnico](docs/validation/IMPLEMENTATION_REPORT.md)
