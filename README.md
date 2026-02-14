# Seg360 — Marketplace de Seguros contra Calamidades

Plataforma digital que conecta consumidores a seguros contra calamidades naturais (enchentes, deslizamentos, vendavais). Simule o risco da sua regiao, compare planos e contrate online.

## Pre-requisitos

- Node.js >= 20.x
- npm >= 10.x
- Docker >= 24.x
- Docker Compose >= 2.x

## Setup Local

```bash
# Clone o repositorio
git clone https://github.com/inematds/seg360.git
cd seg360

# Instale as dependencias
npm install

# Copie o arquivo de variaveis de ambiente
cp .env.example .env

# Suba PostgreSQL e Redis
docker compose up -d

# Gere o Prisma Client e rode as migracoes
npx prisma generate --schema=apps/api/prisma/schema.prisma
npx prisma migrate dev --schema=apps/api/prisma/schema.prisma

# Inicie todos os servicos (frontend + backend)
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- API Docs (Swagger): http://localhost:3001/api/docs

## Scripts Disponiveis

| Script | Descricao |
|--------|-----------|
| `npm run dev` | Inicia frontend e backend em modo desenvolvimento |
| `npm run build` | Build de todos os workspaces |
| `npm run lint` | Lint de todos os workspaces |
| `npm test` | Roda todos os testes |
| `npm run format` | Formata codigo com Prettier |

## Estrutura do Projeto

```
seg360/
├── apps/
│   ├── web/          # Next.js 14+ (App Router) — porta 3000
│   └── api/          # NestJS 10+ — porta 3001
├── packages/
│   └── shared/       # Tipos, constantes e validacoes compartilhadas
├── docs/             # Documentacao do projeto
└── docker-compose.yml
```

## Tech Stack

- **Frontend:** Next.js 14+, Tailwind CSS, shadcn/ui
- **Backend:** NestJS 10+, Prisma 5+, PostgreSQL 16, Redis 7
- **Monorepo:** npm workspaces + Turborepo
- **Testes:** Jest, React Testing Library, Supertest, Playwright
- **CI/CD:** GitHub Actions
