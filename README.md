# Sentinel - Financial Defense Platform

Sentinel é uma plataforma B2B SaaS de defesa financeira e digital para empresas. A primeira fase implementa o **Sentinel Recover**, um motor inteligente que detecta perdas financeiras, pagamentos duplicados, cobranças indevidas e anomalias em transações.

## 🎯 Visão do Produto

Sentinel possui três módulos estratégicos:

### Sentinel Recover (MVP)
- Encontra pagamentos duplicados
- Identifica cobranças recorrentes desnecessárias
- Detecta aumentos anormais de despesas
- Identifica fornecedores incomuns
- Aponta transações potencialmente suspeitas

### Sentinel Pay (Em desenvolvimento)
- Analisa pagamentos antes da aprovação
- Gera pontuação de risco em tempo real
- Identifica alteração de dados bancários
- Detecta notas fiscais duplicadas
- Recomenda aprovação, revisão ou bloqueio

### Sentinel Shield (Em desenvolvimento)
- Monitora acessos e vulnerabilidades
- Identifica ex-funcionários com acesso
- Monitora autenticação em dois fatores
- Verifica backups, domínios e permissões
- Auxilia no desligamento seguro de funcionários

## 🛠️ Stack Técnico

### Frontend
- **Next.js 14** - App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hook Form + Zod** - Forms and validation
- **Recharts** - Data visualization
- **Lucide Icons** - Icon system
- **Supabase Client** - Authentication and real-time

### Backend
- **FastAPI** - Modern Python web framework
- **Python 3.12** - Latest stable Python
- **SQLAlchemy** - ORM
- **Pydantic** - Data validation
- **Pandas** - Data processing
- **Alembic** - Database migrations

### Infrastructure
- **PostgreSQL** - Database
- **Supabase** - Auth, Storage, Real-time
- **Docker Compose** - Local development

## 📋 Pré-requisitos

- Node.js 18+
- Python 3.12+
- Docker and Docker Compose
- PostgreSQL 16+ (via Docker)

## 🚀 Instalação e Execução

### 1. Clone o repositório
```bash
git clone <repository>
cd sentinel
```

### 2. Configure variáveis de ambiente
```bash
cp .env.example .env
```

Edite `.env` com suas configurações de Supabase (opcional para o MVP).

### 3. Inicie os serviços Docker
```bash
docker-compose up -d
```

Isso iniciará o PostgreSQL e a API FastAPI.

### 4. Instale dependências do Frontend
```bash
cd apps/web
npm install
```

### 5. Inicie o Frontend
```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:3000`.

## 📚 Estrutura do Projeto

```
sentinel/
├── apps/
│   ├── web/                    # Next.js frontend
│   │   ├── src/
│   │   │   ├── app/           # Rotas e layouts
│   │   │   ├── components/    # Componentes reutilizáveis
│   │   │   ├── services/      # Serviços de dados
│   │   │   ├── types/         # TypeScript types
│   │   │   └── lib/           # Utilitários
│   │   └── public/            # Assets estáticos
│   │
│   └── api/                    # FastAPI backend
│       ├── app/
│       │   ├── api/           # Rotas da API
│       │   ├── models/        # SQLAlchemy models
│       │   ├── schemas/       # Pydantic schemas
│       │   ├── services/      # Lógica de negócio
│       │   ├── core/          # Configurações
│       │   └── db/            # Database setup
│       ├── migrations/        # Alembic migrations
│       └── tests/             # Testes
│
├── packages/
│   ├── shared-types/          # Tipos compartilhados
│   └── config/                # Configurações compartilhadas
│
├── scripts/                    # Scripts utilitários
├── docs/                       # Documentação
├── docker-compose.yml          # Orquestração local
├── README.md                   # Este arquivo
└── .env.example               # Exemplo de variáveis
```

## 🔑 Funcionalidades do MVP

### Autenticação
- Login com email/senha (UI apenas, integração Supabase em fase 2)
- Cadastro de nova conta
- Onboarding guiado

### Dashboard
- Métricas consolidadas de análise
- Alertas recentes
- Links rápidos para importação e análise

### Importação de Dados
- Upload de arquivos CSV
- Mapeamento automático de colunas
- Prévia dos dados
- Processamento assíncrono

### Análise de Anomalias
- Listagem de alertas detectados
- Filtros por risco, tipo e status
- Detalhes de cada anomalia
- Transações relacionadas como evidências

### Configurações
- Perfil de usuário
- Informações da empresa
- Preferências e segurança

## 🎨 Identidade Visual

A interface segue uma paleta corporativa profissional:

```
Background:           #080B0D (Preto profundo)
Surface:              #11161A (Grafite)
Surface Elevated:     #161C21 (Grafite claro)
Primary Green:        #00F073 (Verde neon)
Primary Light:        #33FF99 (Verde claro)
Text Primary:         #F8FAFC (Branco)
Text Secondary:       #94A3B8 (Cinza claro)
Border:               #263139 (Cinza escuro)
Critical:             #FF4D3D (Vermelho)
High Risk:            #F97316 (Laranja)
Warning:              #FACC15 (Amarelo)
Information:          #3B82F6 (Azul)
```

Fonte: Inter (Google Fonts)

## 🧪 Testes

### Frontend
```bash
cd apps/web
npm run test
```

### Backend
```bash
cd apps/api
poetry run pytest
```

## 🔒 Segurança

O MVP implementa:

- ✅ Validação de formulários com Zod (frontend)
- ✅ Validação de dados com Pydantic (backend)
- ✅ CORS configurado
- ✅ Proteção contra path traversal
- ✅ Nomes de arquivo gerados no servidor
- ✅ Isolamento de dados por empresa
- ✅ Logs de auditoria
- ✅ Sem exposição de credenciais

**Próximas fases:**
- Autenticação Supabase
- RLS (Row Level Security)
- Rate limiting
- Criptografia de dados sensíveis

## 📈 Roadmap

### Fase 1 ✅
- [x] Estrutura do monorepo
- [x] Configuração frontend e backend
- [x] Landing page
- [x] Autenticação UI
- [x] Dashboard mockado
- [x] Sidebar com navegação

### Fase 2 (Em progresso)
- [ ] Integração com Supabase
- [ ] Banco de dados e migrations
- [ ] Upload de arquivos
- [ ] Processamento de CSV
- [ ] Normalização de dados

### Fase 3
- [ ] Detectores de anomalias
- [ ] Motor de scoring de risco
- [ ] Armazenamento de anomalias
- [ ] Dashboard com dados reais

### Fase 4
- [ ] Geração de relatórios
- [ ] Integrações com sistemas financeiros
- [ ] Alertas e notificações
- [ ] Gestão de usuários

### Fase 5+
- [ ] Sentinel Pay
- [ ] Sentinel Shield
- [ ] APIs de terceiros
- [ ] Escalabilidade em nuvem

## 🔄 Fluxo de Desenvolvimento

1. **Branch por feature**: `feature/feature-name`
2. **Commit atomizado**: Mudanças lógicas em commits separados
3. **Pull Requests**: Código review obrigatório antes de merge
4. **Testes**: Toda feature deve ter testes
5. **Documentação**: Documente decisões importantes

## 📞 Contato e Suporte

Para dúvidas ou problemas:
- 📧 Email: contact@sentinel.com
- 💬 Issues: Abra uma issue no repositório
- 📚 Docs: Veja a pasta `/docs`

## 📄 Licença

Copyright © 2024 Sentinel. Todos os direitos reservados.

---

**Sentinel: Veja o risco antes do prejuízo.**
