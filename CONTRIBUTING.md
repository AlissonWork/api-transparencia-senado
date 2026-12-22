# Como contribuir

Obrigado pelo interesse! Este guia vai do clone ao Pull Request.

## Pré-requisitos

- [Git](https://git-scm.com/)
- [Node.js 24](https://nodejs.org/) (a versão está em `.node-version`)
- [Docker](https://www.docker.com/) com o Docker Compose, aberto e rodando

## Rodar o projeto

Os comandos são para Bash (Linux, macOS ou Git Bash no Windows):

```bash
git clone https://github.com/AlissonWork/api-transparencia-senado.git
cd api-transparencia-senado
corepack enable pnpm                              # ativa o pnpm na versão do projeto
pnpm install                                      # instala tudo e gera o cliente do Prisma
cp .env.example .env                              # já vem pronto para o banco local
docker compose up -d --wait                       # sobe o PostgreSQL e espera ficar pronto
pnpm --filter @ts/db exec prisma migrate deploy   # cria as tabelas
pnpm --filter @ts/sync sync                       # traz os dados do Senado (leva alguns minutos)
pnpm dev                                          # API em :3333 e portal em :5173
```

Abra <http://localhost:5173>. Se algo falhar (PowerShell, `corepack` sem permissão, porta 5432 em
uso), veja o passo a passo completo em [Como rodar localmente](README.md#-como-rodar-localmente).

## Rodar os testes

Os testes usam um banco separado, para não apagar os dados do sync. Só na primeira vez:

```bash
docker compose exec db createdb -U senado transparencia_teste
DIRECT_URL="postgresql://senado:senado@localhost:5432/transparencia_teste" pnpm --filter @ts/db exec prisma migrate deploy
```

Depois, sempre que quiser:

```bash
pnpm test
```

## Enviar uma mudança

1. **Issue:** escolha uma das [abertas](https://github.com/AlissonWork/api-transparencia-senado/issues)
   ou abra uma nova contando o problema ou a ideia.
2. **Branch:** crie a partir da `main`, com o prefixo do tipo de mudança: `feat/`, `fix/`, `docs/`,
   `chore/` ou `test/`.
3. **Commits:** use [Conventional Commits](https://www.conventionalcommits.org/pt-br/) em português,
   como `fix: corrige o total de gastos`.
4. **Antes de enviar:** rode `pnpm build` e `pnpm test`.
5. **Pull Request:** abra para a `main`, um por tarefa, e cite a issue (`Closes #123`). A CI precisa
   passar.

## Cuidados

- Use `pnpm`, nunca `npm` ou `yarn`.
- Senhas e a URL do banco ficam no `.env`, que não vai para o git.
- A API lê só o banco próprio; nunca chama o Senado durante uma requisição.
- CPF de fornecedor pessoa física é sempre mascarado antes de gravar.

Para mexer em tabelas ou no sync, leia antes o [modelo do banco de dados](docs/banco-de-dados.md).
