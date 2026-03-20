# ObraGerida

Aplicativo mobile de gestão de obras voltado para o uso interno de engenheiros e equipes.

## Arquitetura

Este é um monorepo usando `npm workspaces`.

- `apps/mobile`: Aplicativo React Native (Expo)
- `apps/api`: Backend NestJS
- `packages/shared`: Tipos, enums, validadores e constantes compartilhados

## Instalação

Na raiz do projeto, instale todas as dependências:

```bash
npm install
```

Suba o banco de dados localmente (PostgreSQL e Redis):

```bash
docker-compose up -d
```

### Rodando o Backend (API)

```bash
npm run api
```

### Rodando o Aplicativo Mobile

```bash
npm run mobile
```

## Tecnologias Principais

- **Mobile**: React Native, Expo, React Navigation, SQLite (offline mode), Zustand
- **Backend**: NestJS, TypeORM, PostgreSQL, Redis
- **Infraestrutura**: Docker Compose, EAS Build
