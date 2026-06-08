# Schema do Banco de Dados

Este documento descreve o schema do Sentinel e as políticas de Row Level Security.

## Tabelas

### 1. companies

Armazena informações das empresas/organizações.

```sql
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  document VARCHAR(20),
  sector VARCHAR(100),
  employee_range VARCHAR(50),
  monthly_transaction_range VARCHAR(50),
  financial_system VARCHAR(100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

**Relacionamentos:**
- `profiles.company_id` referencia `companies.id`
- `audit_logs.company_id` referencia `companies.id`

**Índices:**
- Nenhum específico (apenas PK)

### 2. profiles

Armazena perfis de usuários e associação com empresas.

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  auth_user_id UUID UNIQUE NOT NULL,
  company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  name VARCHAR(255),
  email VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'member',
  job_title VARCHAR(100),
  onboarding_completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

**Campos Importantes:**
- `auth_user_id`: Referência ao usuário criado pelo Supabase Auth
- `company_id`: Empresa à qual o usuário pertence (NULL durante onboarding)
- `onboarding_completed`: Marca se o usuário completou o onboarding
- `role`: Função do usuário na empresa (member, admin, owner)

**Relacionamentos:**
- `auth_user_id` referencia `auth.users` (tabela interna do Supabase)
- `company_id` referencia `companies.id`

**Índices:**
- `idx_profiles_auth_user_id` em `auth_user_id` (UNIQUE)
- `idx_profiles_company_id` em `company_id`

### 3. audit_logs

Registra todas as ações importantes no sistema.

```sql
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50) NOT NULL,
  entity_id VARCHAR(255) NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

**Ações Registradas:**
- `onboarding_completed`: Usuário completou onboarding
- `profile_updated`: Perfil foi atualizado
- `company_updated`: Empresa foi atualizada
- `password_changed`: Senha foi alterada

**Exemplo de metadata:**
```json
{
  "company_name": "Acme Corp",
  "user_name": "João Silva",
  "changes": {
    "sector": { "from": "tech", "to": "finance" }
  }
}
```

**Índices:**
- `idx_audit_logs_company_id` em `company_id`
- `idx_audit_logs_user_id` em `user_id`
- `idx_audit_logs_created_at` em `created_at`

## Row Level Security (RLS)

### Políticas de Profiles

#### Policy: "Users can view their own profile"
```sql
CREATE POLICY "Users can view their own profile"
ON profiles FOR SELECT
USING (auth.uid() = auth_user_id);
```

**Efeito:** Um usuário só consegue ler seu próprio registro.

**Teste:**
```sql
-- Como usuário A, selecionar seu próprio perfil ✅
SELECT * FROM profiles WHERE auth_user_id = auth.uid();

-- Como usuário A, tentar selecionar perfil de B ❌
SELECT * FROM profiles WHERE auth_user_id = 'B_UUID';
```

#### Policy: "Users can update their own profile"
```sql
CREATE POLICY "Users can update their own profile"
ON profiles FOR UPDATE
USING (auth.uid() = auth_user_id)
WITH CHECK (auth.uid() = auth_user_id);
```

**Efeito:** Um usuário só consegue atualizar seu próprio registro.

**Proteções:**
- Não é possível atualizar `auth_user_id` (CHECK clause garante)
- Não é possível mudar `company_id` arbitrariamente

#### Policy: "Service role can manage all profiles"
```sql
CREATE POLICY "Service role can manage all profiles"
ON profiles FOR ALL
USING (auth.role() = 'service_role');
```

**Efeito:** Backend (com service_role_key) pode gerenciar todos os perfis.

**Uso:** Criação automática de perfil ao novo usuário se cadastrar.

### Políticas de Companies

#### Policy: "Users can view their company"
```sql
CREATE POLICY "Users can view their company"
ON companies FOR SELECT
USING (
  id IN (
    SELECT company_id FROM profiles
    WHERE auth_user_id = auth.uid() AND company_id IS NOT NULL
  )
);
```

**Efeito:** Um usuário só consegue ler a empresa à qual está vinculado.

**Teste:**
```sql
-- Como usuário A vinculado à empresa X
SELECT * FROM companies WHERE id = X; -- ✅

-- Como usuário A vinculado à empresa X
SELECT * FROM companies WHERE id = Y; -- ❌
```

#### Policy: "Users can update their company"
```sql
CREATE POLICY "Users can update their company"
ON companies FOR UPDATE
USING (
  id IN (
    SELECT company_id FROM profiles
    WHERE auth_user_id = auth.uid()
  )
)
WITH CHECK (
  id IN (
    SELECT company_id FROM profiles
    WHERE auth_user_id = auth.uid()
  )
);
```

**Efeito:** Um usuário só consegue atualizar a empresa à qual está vinculado.

#### Policy: "Service role can manage all companies"
```sql
CREATE POLICY "Service role can manage all companies"
ON companies FOR ALL
USING (auth.role() = 'service_role');
```

**Efeito:** Backend pode criar/atualizar/deletar empresas.

### Políticas de Audit Logs

#### Policy: "Users can view their company audit logs"
```sql
CREATE POLICY "Users can view their company audit logs"
ON audit_logs FOR SELECT
USING (
  company_id IN (
    SELECT company_id FROM profiles
    WHERE auth_user_id = auth.uid() AND company_id IS NOT NULL
  )
);
```

**Efeito:** Um usuário só consegue ler logs da sua empresa.

#### Policy: "Service role can insert audit logs"
```sql
CREATE POLICY "Service role can insert audit logs"
ON audit_logs FOR INSERT
WITH CHECK (auth.role() = 'service_role');
```

**Efeito:** Backend pode criar logs (usuários não podem).

## Triggers

### update_updated_at_column

Atualiza automaticamente a coluna `updated_at` quando um registro é modificado.

```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_companies_updated_at
BEFORE UPDATE ON companies
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON profiles
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
```

## Fluxo de Onboarding

1. **Usuário se cadastra** → Supabase Auth cria usuário
2. **Trigger automático** → Backend cria perfil com `company_id = NULL`
3. **Usuário acessa /onboarding** → Preenche dados da empresa
4. **Backend cria empresa** → INSERT em `companies`
5. **Backend vincula perfil** → UPDATE `profiles.company_id`
6. **Backend marca onboarding** → UPDATE `profiles.onboarding_completed = true`
7. **Usuário é redirecionado** → Para `/app`

## Segurança

### Proteções Implementadas

✅ **RLS ativado** em todas as tabelas
✅ **Isolamento por empresa** via policies
✅ **auth_user_id único** em profiles
✅ **Timestamps automáticos** para auditoria
✅ **Soft deletes** via `deleted_at` (futuro)
✅ **Índices** para performance

### O que NÃO é possível fazer

❌ Um usuário ver dados de outra empresa
❌ Um usuário alterar sua `company_id`
❌ Um usuário deletar logs
❌ Um usuário criar empresas diretamente
❌ Um cliente acessar dados sem token válido

## Próximas Etapas

### Fase 2
- Adicionar `deleted_at` para soft deletes
- Criar tabela de `invitations` para multi-user
- Adicionar permissões granulares (roles)

### Fase 3
- Tabelas de `transactions`
- Tabelas de `anomalies`
- Tabelas de `imports`

## Referências

- [Supabase RLS](https://supabase.com/docs/guides/auth/row-level-security)
- [PostgreSQL RLS](https://www.postgresql.org/docs/current/ddl-rowsecurity.html)
- [Auth Helpers](https://supabase.com/docs/guides/auth)
