# 🚀 Quick Start - Sentinel

Instruções rápidas para colocar Sentinel rodando em sua máquina.

## ⚡ 5 Minutos para Começar

### 1. Clone ou acesse o repositório
```bash
cd /c/Projetos/Sentinel
```

### 2. Instale dependências do frontend
```bash
cd apps/web
npm install
```

*Leva ~2-3 minutos dependendo da sua conexão*

### 3. Inicie o frontend
```bash
npm run dev
```

### 4. Acesse no navegador
```
http://localhost:3000
```

### 5. Use credenciais de demo
- **Email:** demo@sentinel.com
- **Senha:** demo123 (ou clique no link de demo)

---

## 🎯 O que você verá

### Landing Page (http://localhost:3000)
- Navbar com logo Sentinel
- Hero section: "Encontre perdas. Bloqueie riscos. Proteja sua empresa."
- Seção de features
- Apresentação do Sentinel Recover
- Segurança e privacidade
- CTA final

### Dashboard (http://localhost:3000/app)
*Clique em "Começar Análise" ou "Entrar"*

- Métricas: Valor analisado, recuperável, alertas
- Alertas recentes com 4 exemplos
- Quick actions: Importar e Ver Alertas
- Sidebar com navegação

### Alertas (http://localhost:3000/app/anomalias)
- Listagem de 4 anomalias mockadas
- Filtros por risco, status, tipo
- Clique em qualquer um para ver detalhes

### Detalhes de Anomalia (http://localhost:3000/app/anomalias/1)
- Explicação completa
- Pontuação de risco
- Transações relacionadas
- Botões de ação (confirmar/descartar)

### Importações (http://localhost:3000/app/importacoes/nova)
- Upload drag-and-drop
- Dicas de como usar

### Configurações (http://localhost:3000/app/configuracoes)
- Perfil de usuário
- Informações da empresa
- Preferências
- Zona de risco (logout, delete account)

---

## 📊 Stack em Execução

### Frontend
```
Next.js 14 (App Router)
├── TypeScript
├── Tailwind CSS
├── React Hook Form + Zod
├── Lucide Icons
└── Recharts
```

### Data
```
Mock Service (services/data.ts)
├── 4 anomalias de exemplo
├── Métricas consolidadas
└── Transações relacionadas
```

### Banco (Opcional)
```
Docker + PostgreSQL 16
(para fase 2 quando implementar API real)
```

---

## 🔧 Comandos Úteis

### Frontend
```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar produção
npm start

# Type checking
npm run type-check

# Lint
npm run lint
```

### Projeto Root
```bash
# Listar workspaces
npm workspaces list

# Rodar comando em todos os workspaces
npm workspaces run lint
```

### Docker (opcional)
```bash
# Iniciar PostgreSQL
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar
docker-compose down
```

---

## 📂 Estrutura Rápida

```
sentinel/
├── apps/
│   ├── web/              ← Frontend Next.js
│   │   └── src/
│   │       ├── app/      ← Rotas/páginas
│   │       ├── components/  ← Botões, Cards, etc
│   │       ├── services/ ← Mock data
│   │       └── types/    ← TypeScript types
│   └── api/              ← Backend FastAPI (preparado)
├── docs/                 ← Documentação
├── README.md             ← Guia principal
└── CHECKLIST.md          ← O que foi feito
```

---

## 🎨 Tema e Cores

Todo implementado em Tailwind CSS:

```
Verde neon:        #00F073  (primary)
Fundo escuro:      #080B0D  (background)
Grafite:           #11161A  (surface)
Vermelho crítico:  #FF4D3D  (danger)
Laranja alto:      #F97316  (high risk)
Amarelo atenção:   #FACC15  (warning)
Azul info:         #3B82F6  (info)
```

---

## 🧭 Navegação do App

### Área Pública
```
/ ........................... Landing page
/login ...................... Login
/cadastro ................... Sign up
/onboarding ................. 3-step setup (após cadastro)
```

### Área Autenticada (com Sidebar)
```
/app ........................ Dashboard
/app/anomalias ............. Alertas listagem
/app/anomalias/[id] ........ Detalhes do alerta
/app/importacoes ........... Histórico de imports
/app/importacoes/nova ...... Upload novo arquivo
/app/recover ............... Sentinel Recover
/app/relatorios ............ Relatórios
/app/configuracoes ......... Configurações
```

---

## ⚙️ Próximas Etapas (Fases)

### Fase 2 - Backend & Dados
```
1. Setup Supabase
2. Implementar autenticação real
3. Criar migrations do banco
4. Adicionar endpoints da API
5. Conectar frontend a API real
```

### Fase 3 - Motor de Detecção
```
1. Implementar detectores
2. Processar CSV real
3. Normalizar dados
4. Gerar anomalias reais
5. Dashboard com dados vivos
```

### Fase 4+ - Módulos Pay & Shield
```
1. Sentinel Pay
2. Sentinel Shield
3. Integrações
4. Escalabilidade
```

---

## 🐛 Troubleshooting

### npm install falha
```bash
# Limpar cache
npm cache clean --force

# Tentar novamente
npm install
```

### Porta 3000 em uso
```bash
# Rodar em porta diferente
npm run dev -- -p 3001

# Ou killall node (cuidado!)
```

### TypeScript errors
```bash
# Type check tudo
npm run type-check

# Deve passar sem erros
```

### Componentes não renderizam
- Verificar se há erro no console (F12)
- Renovar página (Ctrl+R)
- Limpar cache do navegador (Ctrl+Shift+Del)

---

## 📚 Documentação Completa

Quer entender mais?

- **[README.md](README.md)** - Visão completa do projeto
- **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** - Arquitetura técnica
- **[docs/DECISIONS.md](docs/DECISIONS.md)** - Por que cada escolha
- **[PRIMEIRA_ENTREGA.md](PRIMEIRA_ENTREGA.md)** - Resumo desta entrega

---

## 🎉 Está funcionando?

Se você vê:
- ✅ Landing page com logo verde
- ✅ Dashboard com 4 alertas mockados
- ✅ Sidebar funcionando
- ✅ Filtros nas anomalias
- ✅ Detalhes ao clicar em alerta

**PARABÉNS!** 🎊 Sentinel está rodando com sucesso!

---

## 💡 Dicas

1. **Demo Credentials**: Click no "Usar credenciais de demonstração" no login

2. **Responsividade**: Abra DevTools (F12) e teste em Mobile

3. **Dados Mockados**: Veja em `apps/web/src/services/data.ts`

4. **Componentes**: Veja exemplos em `apps/web/src/components/`

5. **Próximas Integrações**: Fácil substituir mock data por API real

---

## 🚀 Ready?

```bash
cd apps/web && npm run dev
```

Acesse: **http://localhost:3000** 🌐

Enjoy! 🎉
