# ObraGerida — Arquitetura Completa do Sistema

App mobile de gestão de obras para uso interno de engenheiros e equipe. Stack: React Native + Expo, NestJS, PostgreSQL + Redis, SQLite offline, Object Storage (R2/S3).

---

## 1. Estrutura de Pastas — Monorepo

Monorepo usando **npm workspaces** (ou Turborepo futuramente) para compartilhar tipos, validações e constantes entre front e back.

```
ObraGerida/
├── apps/
│   ├── mobile/                          # React Native + Expo
│   │   ├── app.json
│   │   ├── App.tsx
│   │   ├── src/
│   │   │   ├── navigation/              # React Navigation (stacks, tabs, drawers)
│   │   │   ├── screens/                 # Telas organizadas por módulo
│   │   │   │   ├── auth/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── obras/
│   │   │   │   ├── rdo/
│   │   │   │   ├── cronograma/
│   │   │   │   ├── financeiro/
│   │   │   │   ├── equipes/
│   │   │   │   ├── materiais/
│   │   │   │   ├── fotos/
│   │   │   │   ├── documentos/
│   │   │   │   ├── checklists/
│   │   │   │   └── configuracoes/
│   │   │   ├── components/              # Componentes reutilizáveis (UI kit)
│   │   │   ├── hooks/                   # Custom hooks (useAuth, useSync, useOffline…)
│   │   │   ├── services/               # Chamadas à API (axios/fetch wrappers)
│   │   │   ├── store/                   # Zustand ou Redux Toolkit
│   │   │   ├── database/               # SQLite schemas, migrations, DAOs
│   │   │   ├── sync/                    # Engine de sincronização offline
│   │   │   ├── utils/                   # Helpers, formatadores, constantes locais
│   │   │   └── assets/                  # Ícones, fontes, imagens estáticas
│   │   ├── eas.json                     # Config Expo EAS Build
│   │   └── package.json
│   │
│   └── api/                             # NestJS Backend
│       ├── src/
│       │   ├── main.ts
│       │   ├── app.module.ts
│       │   ├── config/                  # Variáveis de ambiente, validação
│       │   ├── common/                  # Guards, interceptors, decorators, filters
│       │   ├── auth/                    # JWT, refresh token, roles
│       │   ├── users/
│       │   ├── obras/
│       │   ├── rdo/
│       │   ├── cronograma/
│       │   ├── financeiro/
│       │   ├── equipes/
│       │   ├── materiais/
│       │   ├── fotos/
│       │   ├── documentos/
│       │   ├── checklists/
│       │   ├── notificacoes/
│       │   ├── sinapi/
│       │   ├── sync/                    # Endpoints de sincronização
│       │   ├── subscriptions/           # Stripe/Asaas billing
│       │   ├── storage/                 # Upload para R2/S3
│       │   └── database/               # TypeORM entities, migrations, seeds
│       ├── test/
│       ├── Dockerfile
│       └── package.json
│
├── packages/
│   └── shared/                          # Código compartilhado
│       ├── src/
│       │   ├── types/                   # Interfaces e DTOs tipados
│       │   ├── enums/                   # StatusObra, RoleUser, TipoMaterial…
│       │   ├── validators/              # Zod schemas reutilizáveis
│       │   └── constants/               # Valores fixos (limites de plano, etc.)
│       └── package.json
│
├── .github/
│   └── workflows/
│       ├── api-deploy.yml               # CI/CD backend
│       └── mobile-build.yml             # EAS Build via GitHub Actions
│
├── docker-compose.yml                   # PostgreSQL + Redis local
├── package.json                         # Workspace root
├── turbo.json                           # (opcional) Turborepo config
└── README.md
```

> [!TIP]
> Cada módulo do NestJS segue o padrão: `module.ts`, `controller.ts`, `service.ts`, `dto/`, `entities/`. Isso mantém alta coesão e facilita testes unitários.

---

## 2. Modelagem do Banco de Dados

### Diagrama ER (simplificado)

```mermaid
erDiagram
    TENANT ||--o{ USER : has
    TENANT ||--o{ OBRA : owns
    USER ||--o{ OBRA_USER : participates
    OBRA ||--o{ OBRA_USER : has
    OBRA ||--o{ RDO : has
    OBRA ||--o{ ETAPA : has
    OBRA ||--o{ LANCAMENTO_FINANCEIRO : has
    OBRA ||--o{ MATERIAL_ESTOQUE : has
    OBRA ||--o{ FOTO : has
    OBRA ||--o{ DOCUMENTO : has
    OBRA ||--o{ CHECKLIST : has
    RDO ||--o{ RDO_EQUIPE : has
    RDO ||--o{ RDO_SERVICO : has
    RDO ||--o{ RDO_MATERIAL : has
    ETAPA ||--o{ ETAPA : parent
    ETAPA ||--o{ FOTO : linked
    ETAPA ||--o{ CHECKLIST : linked
    MATERIAL_ESTOQUE ||--o{ MOVIMENTACAO_MATERIAL : has
    CHECKLIST ||--o{ CHECKLIST_ITEM : has
    USER ||--o{ COLABORADOR : manages
    OBRA ||--o{ COLABORADOR_OBRA : has
    COLABORADOR ||--o{ COLABORADOR_OBRA : works
    COLABORADOR ||--o{ PRESENCA : has
    TENANT ||--o{ SUBSCRIPTION : has
```

### Entidades Principais

#### `tenants` — Multi-tenancy por empresa/engenheiro

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| nome | VARCHAR(200) | Nome da empresa |
| email | VARCHAR(255) | Email principal |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

---

#### `users` — Usuários do sistema

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| tenant_id | UUID FK → tenants | |
| nome | VARCHAR(200) | |
| email | VARCHAR(255) UNIQUE | |
| password_hash | VARCHAR(255) | bcrypt |
| role | ENUM('admin', 'engenheiro', 'mestre_obras') | |
| ativo | BOOLEAN | default true |
| refresh_token_hash | VARCHAR(255) | nullable |
| created_at / updated_at | TIMESTAMP | |

---

#### `obras` — Obras cadastradas

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| tenant_id | UUID FK → tenants | |
| nome | VARCHAR(300) | |
| endereco | TEXT | |
| latitude / longitude | DECIMAL | nullable |
| status | ENUM('planejamento','em_andamento','pausada','concluida') | |
| data_inicio / data_previsao_fim | DATE | |
| orcamento_inicial | DECIMAL(15,2) | |
| percentual_avanco | DECIMAL(5,2) | calculado |
| created_at / updated_at | TIMESTAMP | |
| deleted_at | TIMESTAMP | soft delete |

---

#### `obras_users` — Vínculo usuário ↔ obra

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| obra_id | UUID FK | |
| user_id | UUID FK | |
| papel | ENUM('responsavel','equipe') | |
| UNIQUE(obra_id, user_id) | | |

---

#### `rdos` — Relatório Diário de Obra

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| obra_id | UUID FK | |
| user_id | UUID FK | quem registrou |
| data | DATE | |
| clima | ENUM('sol','nublado','chuva_fraca','chuva_forte','tempestade') | |
| clima_obs | TEXT | observações livres |
| observacoes_gerais | TEXT | |
| assinado | BOOLEAN | default false |
| pdf_url | VARCHAR(500) | nullable, gerado após export |
| created_at / updated_at | TIMESTAMP | |
| UNIQUE(obra_id, data) | | 1 RDO por dia por obra |

#### `rdo_equipes` — Equipe presente no dia

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| rdo_id | UUID FK | |
| colaborador_id | UUID FK | |
| funcao | VARCHAR(100) | |
| horas_trabalhadas | DECIMAL(4,1) | |

#### `rdo_servicos` — Serviços executados no dia

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| rdo_id | UUID FK | |
| etapa_id | UUID FK | nullable |
| descricao | TEXT | |
| quantidade | DECIMAL(10,2) | |
| unidade | VARCHAR(20) | m², m³, un, vb… |

#### `rdo_materiais` — Materiais recebidos/usados no dia

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| rdo_id | UUID FK | |
| material_id | UUID FK | |
| quantidade | DECIMAL(10,2) | |
| tipo | ENUM('recebido','utilizado') | |

---

#### `etapas` — Cronograma / WBS

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| obra_id | UUID FK | |
| parent_id | UUID FK → etapas | nullable (hierarquia) |
| nome | VARCHAR(300) | |
| data_inicio_planejada / data_fim_planejada | DATE | |
| data_inicio_real / data_fim_real | DATE | nullable |
| percentual_avanco | DECIMAL(5,2) | |
| ordem | INTEGER | ordenação no Gantt |
| cor | VARCHAR(7) | hex color |
| created_at / updated_at | TIMESTAMP | |

---

#### `lancamentos_financeiros` — Controle financeiro

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| obra_id | UUID FK | |
| etapa_id | UUID FK | nullable |
| categoria | ENUM('material','mao_obra','equipamento','servico_terceiro','outros') | |
| descricao | TEXT | |
| valor | DECIMAL(15,2) | |
| tipo | ENUM('previsto','realizado') | |
| data | DATE | |
| nota_fiscal | VARCHAR(100) | nullable |
| created_at / updated_at | TIMESTAMP | |

---

#### `colaboradores` — Cadastro de mão de obra

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| tenant_id | UUID FK | |
| nome | VARCHAR(200) | |
| cpf | VARCHAR(14) | nullable |
| funcao | VARCHAR(100) | pedreiro, eletricista… |
| valor_diaria | DECIMAL(10,2) | |
| ativo | BOOLEAN | |
| created_at / updated_at | TIMESTAMP | |

#### `colaboradores_obras` — Vínculo colaborador ↔ obra

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| colaborador_id | UUID FK | |
| obra_id | UUID FK | |
| data_inicio / data_fim | DATE | |

#### `presencas` — Registro de presença diário

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| colaborador_id | UUID FK | |
| obra_id | UUID FK | |
| data | DATE | |
| presente | BOOLEAN | |
| horas | DECIMAL(4,1) | |
| observacao | TEXT | nullable |
| UNIQUE(colaborador_id, obra_id, data) | | |

---

#### `materiais` — Catálogo de materiais

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| tenant_id | UUID FK | |
| nome | VARCHAR(300) | |
| unidade | VARCHAR(20) | |
| sinapi_codigo | VARCHAR(20) | nullable |
| preco_referencia | DECIMAL(15,2) | nullable, da SINAPI |
| created_at / updated_at | TIMESTAMP | |

#### `materiais_estoque` — Saldo por obra

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| obra_id | UUID FK | |
| material_id | UUID FK | |
| saldo_atual | DECIMAL(15,3) | |
| estoque_minimo | DECIMAL(15,3) | alerta quando abaixo |
| UNIQUE(obra_id, material_id) | | |

#### `movimentacoes_materiais` — Entradas e saídas

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| material_estoque_id | UUID FK | |
| tipo | ENUM('entrada','saida','ajuste') | |
| quantidade | DECIMAL(15,3) | |
| descricao | TEXT | |
| data | DATE | |
| user_id | UUID FK | quem registrou |
| created_at | TIMESTAMP | |

---

#### `fotos` — Registro fotográfico

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| obra_id | UUID FK | |
| etapa_id | UUID FK | nullable |
| user_id | UUID FK | |
| url | VARCHAR(500) | URL no R2/S3 |
| thumbnail_url | VARCHAR(500) | |
| legenda | TEXT | |
| latitude / longitude | DECIMAL | nullable |
| data_registro | TIMESTAMP | |
| created_at | TIMESTAMP | |

---

#### `documentos` — Gestão de documentos

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| obra_id | UUID FK | |
| tipo | ENUM('art','planta','contrato','nota_fiscal','alvara','outro') | |
| nome | VARCHAR(300) | |
| url | VARCHAR(500) | |
| tamanho_bytes | BIGINT | |
| mime_type | VARCHAR(100) | |
| user_id | UUID FK | quem enviou |
| created_at / updated_at | TIMESTAMP | |

---

#### `checklists` — Checklists de qualidade

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| obra_id | UUID FK | |
| etapa_id | UUID FK | nullable |
| titulo | VARCHAR(300) | |
| categoria | ENUM('fundacao','estrutura','eletrica','hidraulica','acabamento','geral') | |
| status | ENUM('pendente','em_andamento','concluido') | |
| created_at / updated_at | TIMESTAMP | |

#### `checklist_items` — Itens do checklist

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| checklist_id | UUID FK | |
| descricao | TEXT | |
| conforme | BOOLEAN | nullable (null = não verificado) |
| observacao | TEXT | nullable |
| foto_id | UUID FK → fotos | nullable |
| ordem | INTEGER | |

---

#### `sinapi_insumos` — Tabela SINAPI importada

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| codigo | VARCHAR(20) UNIQUE | |
| descricao | TEXT | |
| unidade | VARCHAR(20) | |
| preco | DECIMAL(15,2) | |
| estado | VARCHAR(2) | UF |
| data_referencia | DATE | mês/ano da tabela |
| created_at | TIMESTAMP | |

---

#### `subscriptions` — Assinaturas

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| tenant_id | UUID FK | |
| plano | ENUM('basico','pro') | |
| status | ENUM('ativa','cancelada','inadimplente','trial') | |
| gateway | ENUM('stripe','asaas') | |
| gateway_subscription_id | VARCHAR(255) | |
| data_inicio | TIMESTAMP | |
| data_fim_periodo | TIMESTAMP | |
| created_at / updated_at | TIMESTAMP | |

---

#### `notifications` — Notificações push

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| user_id | UUID FK | |
| tipo | ENUM('prazo_vencendo','estoque_critico','rdo_pendente','geral') | |
| titulo | VARCHAR(300) | |
| mensagem | TEXT | |
| lida | BOOLEAN | default false |
| data | TIMESTAMP | |
| metadata | JSONB | payload extra (obra_id, etapa_id…) |

---

#### `sync_log` — Controle de sincronização

| Coluna | Tipo | Notas |
|---|---|---|
| id | UUID PK | |
| user_id | UUID FK | |
| device_id | VARCHAR(255) | |
| entity_type | VARCHAR(100) | nome da tabela |
| entity_id | UUID | |
| action | ENUM('create','update','delete') | |
| payload | JSONB | dados do registro |
| synced_at | TIMESTAMP | nullable |
| conflict | BOOLEAN | |
| resolved_at | TIMESTAMP | nullable |
| created_at | TIMESTAMP | |

---

## 3. Rotas da API REST

Base URL: `/api/v1`

### Auth

| Método | Rota | Descrição | Auth |
|---|---|---|---|
| POST | `/auth/register` | Registrar tenant + admin | Público |
| POST | `/auth/login` | Login → JWT + refresh | Público |
| POST | `/auth/refresh` | Trocar refresh por novo JWT | Refresh token |
| POST | `/auth/logout` | Invalidar refresh token | JWT |
| GET | `/auth/me` | Dados do usuário logado | JWT |

### Users

| Método | Rota | Descrição | Roles |
|---|---|---|---|
| GET | `/users` | Listar usuários do tenant | admin |
| POST | `/users` | Criar usuário (convite) | admin |
| PATCH | `/users/:id` | Editar usuário | admin |
| DELETE | `/users/:id` | Desativar usuário | admin |

### Obras

| Método | Rota | Descrição | Roles |
|---|---|---|---|
| GET | `/obras` | Listar obras do tenant | all |
| POST | `/obras` | Criar obra | admin, eng |
| GET | `/obras/:id` | Detalhe da obra | all |
| PATCH | `/obras/:id` | Editar obra | admin, eng |
| DELETE | `/obras/:id` | Soft-delete | admin |
| GET | `/obras/:id/dashboard` | Dashboard resumido | all |
| POST | `/obras/:id/users` | Vincular usuário à obra | admin, eng |
| DELETE | `/obras/:id/users/:userId` | Desvincular | admin, eng |

### RDO

| Método | Rota | Descrição |
|---|---|---|
| GET | `/obras/:obraId/rdos` | Listar RDOs da obra |
| POST | `/obras/:obraId/rdos` | Criar RDO do dia |
| GET | `/obras/:obraId/rdos/:id` | Detalhe com equipe + serviços + materiais |
| PATCH | `/obras/:obraId/rdos/:id` | Editar RDO |
| POST | `/obras/:obraId/rdos/:id/export-pdf` | Gerar e retornar PDF |
| POST | `/obras/:obraId/rdos/:id/equipe` | Add membro à equipe do dia |
| POST | `/obras/:obraId/rdos/:id/servicos` | Add serviço executado |
| POST | `/obras/:obraId/rdos/:id/materiais` | Add material recebido/usado |

### Cronograma / Etapas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/obras/:obraId/etapas` | Listar etapas (hierárquico) |
| POST | `/obras/:obraId/etapas` | Criar etapa |
| PATCH | `/obras/:obraId/etapas/:id` | Editar etapa (avanço, datas) |
| DELETE | `/obras/:obraId/etapas/:id` | Remover etapa |
| PATCH | `/obras/:obraId/etapas/:id/avanco` | Atualizar % de avanço |
| GET | `/obras/:obraId/etapas/gantt` | Dados formatados p/ Gantt |

### Financeiro

| Método | Rota | Descrição |
|---|---|---|
| GET | `/obras/:obraId/financeiro` | Resumo previsto × realizado |
| GET | `/obras/:obraId/financeiro/lancamentos` | Listar lançamentos |
| POST | `/obras/:obraId/financeiro/lancamentos` | Criar lançamento |
| PATCH | `/obras/:obraId/financeiro/lancamentos/:id` | Editar |
| DELETE | `/obras/:obraId/financeiro/lancamentos/:id` | Remover |

### Equipes / Colaboradores

| Método | Rota | Descrição |
|---|---|---|
| GET | `/colaboradores` | Listar do tenant |
| POST | `/colaboradores` | Cadastrar colaborador |
| PATCH | `/colaboradores/:id` | Editar |
| DELETE | `/colaboradores/:id` | Desativar |
| POST | `/obras/:obraId/colaboradores` | Vincular à obra |
| GET | `/obras/:obraId/presencas` | Listar presenças |
| POST | `/obras/:obraId/presencas` | Registrar presença em lote |

### Materiais / Estoque

| Método | Rota | Descrição |
|---|---|---|
| GET | `/materiais` | Catálogo do tenant |
| POST | `/materiais` | Cadastrar material |
| PATCH | `/materiais/:id` | Editar |
| GET | `/obras/:obraId/estoque` | Saldo de materiais na obra |
| POST | `/obras/:obraId/estoque/movimentacao` | Registrar movimentação |
| GET | `/obras/:obraId/estoque/alertas` | Itens abaixo do mínimo |

### Fotos

| Método | Rota | Descrição |
|---|---|---|
| GET | `/obras/:obraId/fotos` | Listar fotos (filtro por etapa) |
| POST | `/obras/:obraId/fotos` | Upload foto (multipart → R2/S3) |
| DELETE | `/obras/:obraId/fotos/:id` | Remover foto |

### Documentos

| Método | Rota | Descrição |
|---|---|---|
| GET | `/obras/:obraId/documentos` | Listar por tipo |
| POST | `/obras/:obraId/documentos` | Upload documento |
| GET | `/obras/:obraId/documentos/:id/download` | Gerar URL assinada p/ download |
| DELETE | `/obras/:obraId/documentos/:id` | Remover |

### Checklists

| Método | Rota | Descrição |
|---|---|---|
| GET | `/obras/:obraId/checklists` | Listar checklists |
| POST | `/obras/:obraId/checklists` | Criar checklist |
| GET | `/obras/:obraId/checklists/:id` | Detalhe com itens |
| PATCH | `/obras/:obraId/checklists/:id` | Editar checklist |
| PATCH | `/obras/:obraId/checklists/:id/itens/:itemId` | Marcar conforme/não-conforme |
| DELETE | `/obras/:obraId/checklists/:id` | Remover |

### SINAPI

| Método | Rota | Descrição |
|---|---|---|
| GET | `/sinapi/insumos` | Buscar insumos (search, paginado) |
| GET | `/sinapi/insumos/:codigo` | Detalhe do insumo |
| POST | `/sinapi/importar` | Importar CSV/xlsx da SINAPI | admin |

### Notificações

| Método | Rota | Descrição |
|---|---|---|
| GET | `/notificacoes` | Listar do usuário |
| PATCH | `/notificacoes/:id/lida` | Marcar como lida |
| PATCH | `/notificacoes/ler-todas` | Marcar todas como lidas |

### Subscriptions

| Método | Rota | Descrição |
|---|---|---|
| GET | `/subscription` | Status da assinatura |
| POST | `/subscription/checkout` | Criar sessão de pagamento |
| POST | `/subscription/webhook` | Webhook Stripe/Asaas |
| PATCH | `/subscription/cancel` | Cancelar assinatura |

### Sync

| Método | Rota | Descrição |
|---|---|---|
| POST | `/sync/push` | Enviar alterações offline → servidor |
| GET | `/sync/pull` | Puxar alterações desde last_sync_at |
| GET | `/sync/status` | Status de sincronização |

---

## 4. Fluxo de Sincronização Offline (SQLite → PostgreSQL)

### Princípios

- **Offline-first**: o app grava tudo localmente no SQLite; a API é secundária
- **Sync incremental**: baseado em `updated_at` + fila de operações pendentes
- **Conflitos**: server wins por padrão, com notificação ao usuário para itens críticos

### Arquitetura

```mermaid
flowchart LR
    A["App SQLite"] -->|push pendentes| B["POST /sync/push"]
    B --> C["PostgreSQL"]
    C -->|pull novidades| D["GET /sync/pull?since=timestamp"]
    D --> A
```

### Estrutura no SQLite local

Cada tabela local espelha a do PostgreSQL com colunas extras:

| Coluna extra | Tipo | Descrição |
|---|---|---|
| `_sync_status` | TEXT | `synced`, `pending_create`, `pending_update`, `pending_delete` |
| `_local_updated_at` | TEXT (ISO 8601) | Timestamp local da última edição |
| `_server_updated_at` | TEXT (ISO 8601) | Última versão vinda do servidor |
| `_conflict` | INTEGER | 0 ou 1 |

### Fluxo Detalhado

#### PUSH (dispositivo → servidor)

```
1. Coletar todos os registros com _sync_status != 'synced'
2. Agrupar por entidade e ação (create/update/delete)
3. Enviar em lote via POST /sync/push:
   {
     "device_id": "uuid-dispositivo",
     "changes": [
       {
         "entity": "rdos",
         "action": "create",
         "local_id": "uuid-local",
         "data": { ...campos... },
         "local_updated_at": "2026-03-19T10:00:00Z"
       },
       ...
     ]
   }
4. Servidor processa cada item:
   - CREATE → insere, retorna server_id e server_updated_at
   - UPDATE → compara server_updated_at:
     - Se server == local._server_updated_at → aplica update
     - Se server > local._server_updated_at → CONFLITO (server wins, retorna ambas versões)
   - DELETE → soft-delete no servidor
5. Resposta com resultado por item:
   {
     "results": [
       { "local_id": "...", "server_id": "...", "status": "ok", "server_updated_at": "..." },
       { "local_id": "...", "status": "conflict", "server_version": {...}, "client_version": {...} }
     ]
   }
6. App atualiza _sync_status → 'synced' e _server_updated_at
7. Para conflitos: armazena ambas versões, marca _conflict = 1, notifica usuário
```

#### PULL (servidor → dispositivo)

```
1. GET /sync/pull?since=<last_sync_timestamp>&device_id=<id>
2. Servidor retorna todos os registros com updated_at > since:
   {
     "changes": [
       { "entity": "etapas", "action": "update", "id": "...", "data": {...}, "updated_at": "..." },
       ...
     ],
     "server_time": "2026-03-19T10:05:00Z"
   }
3. App aplica no SQLite com merge:
   - Se _sync_status == 'synced' → aplica direto
   - Se _sync_status == 'pending_*' → marca conflito se dados divergem
4. Atualiza last_sync_timestamp = server_time
```

#### Tratamento de arquivos (fotos/documentos)

```
1. Foto tirada offline → salva no filesystem local + referência no SQLite com url = 'local://path'
2. No PUSH, arquivos com url = 'local://*' são enviados via multipart ao /fotos ou /documentos
3. Servidor retorna URL final do R2/S3 → app atualiza o registro local
```

#### Estratégia de sincronização automática

```
- Ao detectar conexão → trigger sync imediato (push + pull)
- Quando app está online → sync a cada 5 minutos em background
- Notificação ao usuário se há conflitos pendentes para resolução
- Retry com backoff exponencial em caso de falha
```

> [!IMPORTANT]
> O RDO tem regra especial: 1 por dia por obra. Se dois dispositivos criarem RDO para o mesmo dia, o servidor faz merge dos sub-itens (equipe, serviços, materiais) em vez de rejeitar.

---

## 5. Roadmap em Fases

### Fase 1 — MVP (8–10 semanas)

**Objetivo**: app funcional com fluxo básico publicável na Play Store.

| Módulo | Escopo |
|---|---|
| Auth | Login, JWT + refresh, roles (admin/mestre) |
| Obras | CRUD, listagem, status |
| Dashboard | Lista de obras com status e % resumido |
| RDO | Criação e listagem de RDOs com equipe + serviços |
| Cronograma | CRUD de etapas com visualização em lista (sem Gantt) |
| Fotos | Upload de fotos vinculadas à obra |
| Offline básico | SQLite para obras e RDOs, sync simples push/pull |
| Backend | NestJS + PostgreSQL + Docker local, deploy Railway/Render |
| Build | EAS Build gerando APK, CI básico no GitHub Actions |

**Marco**: APK funcional para uso interno / beta testing

---

### Fase 2 — V1 (6–8 semanas)

**Objetivo**: produto completo para lançamento comercial.

| Módulo | Escopo |
|---|---|
| Financeiro | Orçamento, lançamentos, previsto × realizado, alertas |
| Equipes | CRUD de colaboradores, presença diária, valor diária |
| Materiais | Catálogo, estoque por obra, movimentações, alertas |
| Cronograma Gantt | Gráfico de Gantt interativo (planejado vs realizado) |
| Checklists | Checklists customizáveis por etapa, com fotos nos itens |
| Documentos | Upload e organização (ART, plantas, NFs…) |
| RDO avançado | Materiais no RDO, exportação PDF |
| Offline completo | Sync de todas as entidades, resolução de conflitos |
| Notificações push | Firebase Cloud Messaging, alertas automáticos |
| Assinatura | Integração Stripe/Asaas, paywall, limites por plano |

**Marco**: Lançamento na Google Play Store com assinatura ativa

---

### Fase 3 — V2 (8–12 semanas)

**Objetivo**: funcionalidades avançadas e diferenciação competitiva.

| Módulo | Escopo |
|---|---|
| SINAPI | Importação da tabela, busca e vínculo com materiais |
| Relatórios avançados | Dashboards com gráficos (Victory Native), exportação Excel |
| Templates checklist | Biblioteca de templates reutilizáveis |
| Multi-dispositivo | Sync otimizado para múltiplos dispositivos por usuário |
| iOS | Build IPA via EAS, publicação na App Store |
| Performance | Cache com Redis, paginação otimizada, compressão de imagens |
| Auditoria | Log de alterações (quem editou o quê) |
| Onboarding | Tour guiado no app, tela de boas-vindas |
| Localização | i18n (pt-BR padrão, preparação para es) |

**Marco**: App completo em ambas as lojas, diferenciais sobre concorrência

---

## Verificação

Como este documento é exclusivamente de planejamento/arquitetura (nenhum código sendo gerado), a verificação será:

### Revisão do Usuário
- Confirmar que a estrutura de pastas atende
- Validar entidades do banco de dados e relacionamentos
- Aprovar organização das rotas REST
- Validar fluxo de sync offline proposto
- Validar priorização do roadmap
