# Decisões Arquiteturais

## 1. Escolha do Stack - Next.js + FastAPI

**Decisão:** Usar Next.js 14 (App Router) para frontend e FastAPI para backend.

**Razões:**
- Next.js: Ecosystem maduro, App Router moderno, suporte a SSR/SSG, deploy simplificado
- FastAPI: Async nativo, performance, validação automática com Pydantic, autodocs

**Alternativas consideradas:**
- React + Node.js: Mais familiar, mas backend em Python é melhor para ML/análise
- Vue + Django: Funciona, mas Next.js/FastAPI é mais moderno
- SvelteKit + Go: Muito diferente do que a equipe está acostumada

---

## 2. Monorepo com Yarn Workspaces

**Decisão:** Estruturar como monorepo com `apps/web` e `apps/api` em um único repositório.

**Razões:**
- Compartilhamento de tipos TypeScript (future-proof)
- Versionamento único e coordenado
- Facilita sincronização entre frontend e backend
- Deploy coordenado em CI/CD

**Alternativas rejeitadas:**
- Múltiplos repositórios: Complexidade de sincronização
- Lerna: Yarn workspaces é suficiente para esta escala

---

## 3. Tailwind CSS para Styling

**Decisão:** Usar Tailwind CSS em vez de CSS Modules ou CSS-in-JS.

**Razões:**
- Utility-first = prototipagem rápida
- Sem overhead de runtime
- Fácil manutenção da identidade visual
- Excelente suporte para temas customizados
- Bundle size pequeno

**Alternativas rejeitadas:**
- CSS Modules: Verbose, demorado para protipar
- styled-components: Runtime overhead, overkill para MVP
- Bootstrap: Genérico, difícil customizar cores da brand

---

## 4. Supabase para Auth/Storage (Fase 2)

**Decisão:** Integração com Supabase via Supabase Client (não Firebase).

**Razões:**
- PostgreSQL nativo (não vendor lock-in com NoSQL)
- Row Level Security (RLS) para isolamento de dados
- Auth pronto (emails, OAuth, 2FA)
- Storage para arquivos CSV
- Real-time (futuro)
- Open source self-hostable

**Alternativas rejeitadas:**
- Firebase: NoSQL, difícil para análise de dados
- AWS Cognito: Muito complexo, sem storage integrado
- Auth0: Caro, overkill para MVP
- Implementar auth custom: Security risk, demorado

---

## 5. Pydantic para Validação no Backend

**Decisão:** Usar Pydantic v2 para validação de requests/responses.

**Razões:**
- Type hints nativas
- Geração de JSON Schema automática
- Serialização segura
- Performance superior a alternativas

**Alternativas rejeitadas:**
- Marshmallow: Antigo, menos intuitivo
- Validação manual: Error-prone, código repetitivo

---

## 6. SQLAlchemy ORM com Alembic

**Decisão:** SQLAlchemy 2.0 com async support e Alembic para migrations.

**Razões:**
- Type hints completos (SQLAlchemy 2.0)
- Async nativo
- Migrations versionadas com Alembic
- Compatível com PostgreSQL, MySQL, SQLite
- Segurança contra SQL injection

**Alternativas rejeitadas:**
- Tortoise ORM: Menos maduro
- Raw SQL: Difícil manter, pouca segurança
- Django ORM: Requer Django inteiro

---

## 7. UUID como Primary Key

**Decisão:** Usar UUID v4 em vez de auto-increment integers.

**Razões:**
- Distribuído (não depende de sequência central)
- Mais seguro (não exposição de IDs sequenciais)
- Melhor para horizontal scaling futuro
- Compatível com federação de dados

**Trade-off:**
- Índices ligeiramente maiores
- Menos "amigável" para debug manual

---

## 8. Decimal para Valores Monetários

**Decisão:** Usar `DECIMAL(15,2)` no banco e `Decimal` no Python/Pydantic.

**Razões:**
- Evita erros de ponto flutuante
- Precisão exata para valores monetários
- Requerido por regulações financeiras
- Segurança

**Alternativas rejeitadas:**
- Float: Erros de arredondamento catastróficos
- Integer (centavos): Mais complexo de trabalhar

---

## 9. Componentes Reutilizáveis com Compound Components

**Decisão:** Padrão de Compound Components para Card, Button, etc.

**Exemplo:**
```tsx
<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
    <CardDescription>Descrição</CardDescription>
  </CardHeader>
  <CardContent>
    Conteúdo aqui
  </CardContent>
</Card>
```

**Razões:**
- Flexibilidade sem prop drilling
- Composição clara
- Fácil customização
- Padrão usado em shadcn/ui e Radix

---

## 10. Validação em Múltiplas Camadas

**Decisão:** Validar em frontend (Zod) e backend (Pydantic).

**Razões:**
- Frontend: UX rápido, feedback imediato
- Backend: Segurança, não confia em cliente
- Pydantic autodocs (OpenAPI)

**Não é redundância:**
- Frontend pode ser bypassado
- Requisitos podem mudar
- Segurança in-depth

---

## 11. Dados Mockados em Service Layer

**Decisão:** Criar serviço de dados (`services/data.ts`) que será substituído por API calls.

**Razões:**
- Frontend funciona sem backend durante dev
- Fácil transição para API real
- Testes mais simples
- Menos acoplamento

**Substituição:**
```ts
// Fase 1 (atual)
export async function getDashboardMetrics() {
  return mockMetrics;
}

// Fase 2+
export async function getDashboardMetrics() {
  return await api.get('/metrics');
}
```

---

## 12. Docker Compose para Local Development

**Decisão:** Docker apenas para banco (PostgreSQL), frontend e backend rodam localmente.

**Razões:**
- Desenvolvimento rápido
- Debug nativo (não container overhead)
- Logs diretos no terminal
- Espelhação com produção apenas no banco

**Alternativas:**
- Docker para tudo: Mais lento em Windows/Mac
- Sem Docker: Setup manual do PostgreSQL mais difícil

---

## 13. Detectores como Classes Registradas

**Decisão:** Padrão Registry para detectores de anomalias (fase 2).

```python
class DuplicatePaymentDetector(BaseDetector):
    def detect(self, transactions): ...

DETECTORS = {
    'duplicate': DuplicatePaymentDetector(),
    'recurring': RecurringChargeDetector(),
}
```

**Razões:**
- Adicionar novos detectores sem modificar código existente
- Fácil desativar detectores
- Testável
- Plugable

---

## 14. Isolamento de Dados por Company ID

**Decisão:** Todas as queries filtram automaticamente por `company_id`.

**Implementação:**
```python
@router.get("/anomalies")
def get_anomalies(company_id: UUID, db: Session):
    return db.query(Anomaly).filter(
        Anomaly.company_id == company_id
    )
```

**Por quê:**
- Defense in depth
- Não confiar em token do frontend
- Backup para RLS do Supabase (fase 2)

---

## 15. Logs de Auditoria para Conformidade

**Decisão:** Registrar todas as ações em tabela `audit_logs`.

**Rastreado:**
- Quem (user_id)
- O quê (action)
- Quando (created_at)
- Qual entidade (entity_type, entity_id)

**Razões:**
- LGPD compliance
- Forensics
- Rastreamento de mudanças
- Segurança

---

## Decisões Não Tomadas (Para Futuras Fases)

### ❌ NOT NOW: GraphQL
Razão: REST é suficiente para MVP, GraphQL é overkill
Reavaliado em: Fase 4 (se houver múltiplos clientes)

### ❌ NOT NOW: Redis Cache
Razão: Banco sem muita contention ainda
Adicionado em: Fase 3 (performance optimization)

### ❌ NOT NOW: Celery/Bull Tasks
Razão: Processamento síncrono OK para MVP
Adicionado em: Fase 3 (background jobs para upload)

### ❌ NOT NOW: Kubernetes
Razão: Escala pequena, Docker Compose suficiente
Adicionado em: Fase 4+ (produção multi-region)

### ❌ NOT NOW: Testes E2E com Cypress
Razão: Testes unitários e integração suficientes agora
Adicionado em: Fase 2 (quando autenticação real)

---

## Mudanças Futuras Esperadas

### Quando adicionar Supabase (Fase 2):
1. Remover dados mockados
2. Implementar autenticação real
3. Ativar RLS no PostgreSQL
4. Setup Storage para CSV

### Quando adicionar Detectores Reais (Fase 3):
1. Implementar serviços de detecção
2. Adicionar índices no banco para performance
3. Implementar Celery para processamento async
4. Cache com Redis

### Quando escalar (Fase 4+):
1. Adicionar Redis
2. Setup Kubernetes
3. Load balancing
4. CDN para assets
5. Webhooks e APIs públicas

---

## Referências

- [Next.js App Router](https://nextjs.org/docs/app)
- [FastAPI Best Practices](https://fastapi.tiangolo.com/deployment/concepts/)
- [SQLAlchemy 2.0](https://docs.sqlalchemy.org/en/20/)
- [Tailwind CSS](https://tailwindcss.com)
- [Supabase Documentation](https://supabase.com/docs)
- [PostgreSQL Security](https://www.postgresql.org/docs/current/sql-syntax.html)
