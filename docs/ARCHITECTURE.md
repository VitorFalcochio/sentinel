# Arquitetura do Sentinel

## Visão Geral

Sentinel é um monorepo com arquitetura cliente-servidor separada:

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (Next.js)                        │
│              http://localhost:3000                           │
└─────────────────────────────────────────────────────────────┘
                              ↓
                         (API REST)
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                    Backend (FastAPI)                         │
│              http://localhost:8000                           │
└─────────────────────────────────────────────────────────────┘
                              ↓
                       (SQL Queries)
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   PostgreSQL Database                        │
│              localhost:5432/sentinel                         │
└─────────────────────────────────────────────────────────────┘
```

## Camadas da Arquitetura

### Frontend (Next.js)

```
apps/web/
├── src/
│   ├── app/                 # Rotas (App Router)
│   │   ├── (auth)/         # Rotas públicas de auth
│   │   ├── app/            # Rotas autenticadas
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Landing page
│   │
│   ├── components/         # Componentes reutilizáveis
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Navbar.tsx
│   │   └── SentinelLogo.tsx
│   │
│   ├── services/           # Camada de dados
│   │   └── data.ts        # Funções de fetch (será integrado com API)
│   │
│   ├── types/              # Tipos TypeScript compartilhados
│   │   └── index.ts
│   │
│   └── lib/                # Utilitários
│       └── utils.ts
│
└── public/                 # Assets estáticos
```

**Padrões:**
- Componentes funcional com Hooks
- Client components por padrão (`'use client'`)
- Server components quando apropriado
- CSS-in-JS via Tailwind
- Validação com Zod

### Backend (FastAPI)

```
apps/api/
├── app/
│   ├── api/               # Rotas da API
│   │   ├── __init__.py
│   │   └── endpoints/    # Endpoints por feature
│   │
│   ├── models/           # SQLAlchemy ORM models
│   │   └── models.py     # Todas as entidades
│   │
│   ├── schemas/          # Pydantic schemas
│   │   └── schemas.py    # Request/Response models
│   │
│   ├── services/         # Lógica de negócio
│   │   ├── import.py     # Processamento de imports
│   │   ├── detection.py  # Motor de detecção
│   │   └── scoring.py    # Scoring de risco
│   │
│   ├── core/             # Configuração
│   │   └── config.py     # Settings
│   │
│   ├── db/               # Database setup
│   │   ├── base.py       # Base declarative
│   │   └── session.py    # Session factory
│   │
│   └── main.py           # Aplicação FastAPI
│
├── migrations/           # Alembic migrations
│   ├── env.py
│   ├── alembic.ini
│   └── versions/         # Migration scripts
│
└── tests/                # Testes unitários e integração
    ├── test_imports.py
    ├── test_detection.py
    └── conftest.py       # Fixtures pytest
```

**Padrões:**
- Validação com Pydantic
- Dependency injection para DB session
- Services para lógica complexa
- Schemas para request/response
- Migrations com Alembic

## Fluxo de Dados

### 1. Autenticação
```
Frontend Login
    ↓
Supabase Auth (fase 2)
    ↓
JWT Token
    ↓
API Headers
    ↓
Backend Authorization
```

### 2. Upload e Processamento de CSV
```
User Upload CSV
    ↓
Frontend validates
    ↓
API receives file
    ↓
Store in Supabase Storage
    ↓
Process with Pandas
    ↓
Normalize data
    ↓
Save to Database
    ↓
Run detectors
    ↓
Save anomalies
```

### 3. Visualização de Alertas
```
Frontend requests anomalies
    ↓
API query database
    ↓
Filter by company_id
    ↓
Apply RLS policies
    ↓
Return JSON
    ↓
Frontend renders
    ↓
User confirms/dismisses
```

## Modelos de Dados

### Entidades principais

```
Company
  ├── Profiles (usuários)
  ├── Imports (arquivos enviados)
  │   └── Transactions (linhas do CSV)
  ├── Anomalies (alertas detectados)
  │   ├── AnomalyTransactions (relações)
  │   └── Investigations (ações tomadas)
  └── AuditLogs (rastreamento)
```

### Segurança de dados

**Row Level Security (RLS):**
```
Tabelas filtram automaticamente por company_id
Usuário A não vê dados de Empresa B
```

**Validação:**
```
Frontend: Zod
Backend: Pydantic
Database: Constraints
```

## Processamento de Transações

### Normalização
```
Raw Data → Clean → Validate → Normalize → Store
```

Exemplo:
```
R$ 1.234,56  → 1234.56  (Decimal)
01/06/2024   → 2024-06-01 (DateTime)
EMPRESA LTDA → empresa ltda (lowercase)
```

### Detecção
```
Per Transaction → Analyze → Score → Alert
```

Detectores:
1. Duplicate Payment
2. Recurring Charge
3. Unusual Increase
4. Unusual Supplier

## Performance

### Frontend
- Code splitting automático (Next.js)
- Image optimization
- Lazy loading de componentes
- SWR/React Query para dados (fase 2)

### Backend
- Connection pooling (SQLAlchemy)
- Índices no banco (fase 2)
- Caching com Redis (fase 3)
- Processamento assíncrono (Celery, fase 3)

### Database
- UUID primary keys
- Foreign keys com constraints
- Índices compostos em queries comuns
- Particionamento por data (fase 4)

## Decisões Arquiteturais

### 1. Monorepo
**Por quê:** Compartilhamento de tipos, versionamento único, deployment simplificado
**Alternativas rejeitadas:** Microserviços (overcomplicated), múltiplos repos (sincronização)

### 2. SQLAlchemy ORM
**Por quê:** Type hints, migrations com Alembic, segurança contra SQL injection
**Alternativas rejeitadas:** Raw SQL (error-prone), Tortoise (menos maduro)

### 3. FastAPI
**Por quê:** Async nativo, validação automática, autodocs (Swagger)
**Alternativas rejeitadas:** Django (overhead), Flask (pouca validação)

### 4. Supabase (fase 2)
**Por quê:** Auth pronta, Storage, Real-time, RLS, sem gerenciar infra
**Alternativas:** Firebase (não é SQL), AWS Cognito (complexo)

### 5. Tailwind CSS
**Por ququê:** Utilitário, rápido, customizável, nenhum runtime
**Alternativas rejeitadas:** CSS Modules (verbose), styled-components (runtime)

## Roadmap Arquitetural

### MVP (atual)
- [x] Monorepo com Next.js + FastAPI
- [x] UI mockada com dados in-memory
- [x] Estrutura de banco pronta
- [ ] Integração com Supabase

### Fase 2
- [ ] Supabase Auth + Storage
- [ ] Migrations Alembic
- [ ] Upload e processamento real
- [ ] API endpoints CRUD

### Fase 3
- [ ] Motor de detecção funcional
- [ ] Relatórios
- [ ] Notificações
- [ ] Caching com Redis

### Fase 4+
- [ ] Pay Module
- [ ] Shield Module
- [ ] Webhooks
- [ ] Escalabilidade cloud
