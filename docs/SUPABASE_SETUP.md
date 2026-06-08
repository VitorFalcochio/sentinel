# Configuração do Supabase

Este documento descreve como configurar o Supabase para o Sentinel.

## 1. Criar Projeto Supabase

1. Acesse [supabase.com](https://supabase.com) e crie uma conta
2. Clique em "New Project"
3. Preencha os dados:
   - **Project name**: `sentinel`
   - **Database password**: Escolha uma senha forte
   - **Region**: Escolha a região mais próxima (ex: `us-east-1` ou `eu-central-1`)

## 2. Aguardar Inicialização

O Supabase levará alguns minutos para inicializar. Você receberá um email de confirmação.

## 3. Copiar Variáveis de Ambiente

Após a criação, acesse o projeto e vá para `Settings` → `API`:

Copie os seguintes valores:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyxxxxx.eyxxxxx.xxxxx
SUPABASE_SERVICE_ROLE_KEY=eyxxxxx (em "Service role secret")
SUPABASE_JWT_SECRET=super-secret-jwt-token-xxx (em "JWT Secret")
```

## 4. Atualizar .env

1. Copie `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```

2. Preencha as variáveis:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyxxxxx
   SUPABASE_SERVICE_ROLE_KEY=eyxxxxx
   DATABASE_URL=postgresql://postgres:[PASSWORD]@db.xxxxx.supabase.co:5432/postgres
   SUPABASE_JWT_SECRET=super-secret-jwt-token-xxx
   ```

## 5. Executar Migrations

### Via Supabase Dashboard

1. Acesse o projeto no dashboard
2. Vá para `SQL Editor`
3. Clique em `New Query`
4. Cole o conteúdo de `apps/api/migrations/001_initial_schema.sql`
5. Clique em `Run`

### Via CLI (Alternativo)

```bash
# Instale Supabase CLI
npm install -g supabase

# Login
supabase login

# Link ao projeto
supabase link --project-ref xxxxx

# Execute as migrations
supabase migration up
```

## 6. Verificar Configuração

1. Acesse `Authentication` no dashboard
2. Você verá a seção "Auth Configuration"
3. Verifique se "Email/Password" está ativado

## 7. Configurar URL de Redirecionamento

1. Vá para `Authentication` → `URL Configuration`
2. Em "Redirect URLs", adicione:
   - `http://localhost:3000/app`
   - `http://localhost:3000/onboarding`
   - Sua URL de produção quando disponível

## 8. Adicionar Email Template (Opcional)

Para recuperação de senha funcionar:

1. Vá para `Authentication` → `Email Templates`
2. Verifique se "Reset Password" está configurado
3. A URL de redirecionamento será: `https://seu-dominio.com/redefinir-senha`

## 9. RLS (Row Level Security)

O arquivo de migration já habilita RLS automaticamente. Verifique:

1. No dashboard, vá para `SQL Editor`
2. Execute:
   ```sql
   SELECT * FROM pg_tables WHERE schemaname = 'public';
   ```
3. Verifique que as tabelas têm RLS ativado

## 10. Testar Autenticação

1. Inicie o frontend: `npm run dev`
2. Acesse `http://localhost:3000/cadastro`
3. Crie uma conta
4. Verifique no dashboard em `Authentication` → `Users` se o usuário foi criado
5. Faça login

## Variáveis de Ambiente

### Frontend (PÚBLICAS - expostas no navegador)

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_API_BASE_URL
```

### Backend (PRIVADAS - nunca exponha)

```
SUPABASE_SERVICE_ROLE_KEY
DATABASE_URL
SUPABASE_JWT_SECRET
```

## Estrutura das Tabelas

### Companies
- `id` (UUID): Identificador único
- `name` (VARCHAR): Nome da empresa
- `document` (VARCHAR): CNPJ ou documento
- `sector` (VARCHAR): Setor
- `employee_range` (VARCHAR): Faixa de funcionários
- `monthly_transaction_range` (VARCHAR): Faixa de transações
- `financial_system` (VARCHAR): Sistema financeiro
- `created_at` (TIMESTAMPTZ): Data de criação
- `updated_at` (TIMESTAMPTZ): Última atualização

### Profiles
- `id` (UUID): Identificador único
- `auth_user_id` (UUID): ID do usuário Supabase Auth
- `company_id` (UUID): ID da empresa (foreign key)
- `name` (VARCHAR): Nome do usuário
- `email` (VARCHAR): E-mail
- `role` (VARCHAR): Função (member, admin)
- `job_title` (VARCHAR): Cargo
- `onboarding_completed` (BOOLEAN): Onboarding finalizado?
- `created_at` (TIMESTAMPTZ): Data de criação
- `updated_at` (TIMESTAMPTZ): Última atualização

### Audit Logs
- `id` (UUID): Identificador único
- `company_id` (UUID): ID da empresa
- `user_id` (UUID): ID do usuário
- `action` (VARCHAR): Ação realizada
- `entity_type` (VARCHAR): Tipo de entidade
- `entity_id` (VARCHAR): ID da entidade
- `metadata` (JSONB): Dados adicionais
- `created_at` (TIMESTAMPTZ): Data de criação

## Row Level Security (RLS) Policies

### Profiles
- ✅ Usuário lê apenas seu próprio perfil
- ✅ Usuário atualiza apenas seu próprio perfil
- ✅ Service role pode gerenciar todos

### Companies
- ✅ Usuário lê apenas a empresa vinculada
- ✅ Usuário atualiza apenas a empresa vinculada
- ✅ Service role pode gerenciar todas

### Audit Logs
- ✅ Usuário lê logs da sua empresa
- ✅ Service role pode inserir logs

## Solução de Problemas

### "No Row Found" ao criar conta
- Verifique se a tabela `profiles` existe
- Verifique se a migration foi executada corretamente

### Email de recuperação não funciona
- Verifique a URL de redirecionamento em `Authentication` → `URL Configuration`
- Verifique os templates de email

### RLS retorna "permission denied"
- Verifique o token JWT
- Verifique se as policies foram criadas corretamente

### Erro ao fazer login
- Verifique se o usuário existe em `Authentication` → `Users`
- Verifique as variáveis de ambiente `.env`

## Referências

- [Supabase Documentation](https://supabase.com/docs)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Authentication](https://supabase.com/docs/guides/auth)
- [PostgreSQL](https://supabase.com/docs/guides/database)
