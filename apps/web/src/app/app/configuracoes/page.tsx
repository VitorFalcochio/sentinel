'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { Button } from '@/components/Button';
import { Badge } from '@/components/Badge';
import { LogOut, Bell, Lock, Eye } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Configurações</h1>
        <p className="text-text-secondary">Gerencie as preferências da sua conta e empresa</p>
      </div>

      {/* Account Section */}
      <Card>
        <CardHeader>
          <CardTitle>Conta</CardTitle>
          <CardDescription>Informações da sua conta pessoal</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm text-text-secondary mb-2">E-mail</label>
            <p className="text-text-primary">demo@sentinel.com</p>
          </div>

          <div>
            <label className="block text-sm text-text-secondary mb-2">Nome</label>
            <p className="text-text-primary">Usuário Demo</p>
          </div>

          <div className="pt-4 border-t border-border">
            <Button variant="secondary">Alterar Senha</Button>
          </div>
        </CardContent>
      </Card>

      {/* Company Section */}
      <Card>
        <CardHeader>
          <CardTitle>Empresa</CardTitle>
          <CardDescription>Informações da sua organização</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm text-text-secondary mb-2">Nome da Empresa</label>
            <p className="text-text-primary">Empresa Demo</p>
          </div>

          <div>
            <label className="block text-sm text-text-secondary mb-2">CNPJ</label>
            <p className="text-text-primary">XX.XXX.XXX/0001-XX</p>
          </div>

          <div>
            <label className="block text-sm text-text-secondary mb-2">Setor</label>
            <p className="text-text-primary">Tecnologia</p>
          </div>

          <div className="pt-4 border-t border-border">
            <Button variant="secondary">Editar Informações</Button>
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Preferências</CardTitle>
          <CardDescription>Customize sua experiência</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell size={20} className="text-text-secondary" />
              <div>
                <h4 className="font-semibold text-text-primary">Notificações</h4>
                <p className="text-sm text-text-secondary">Ativar alertas sobre anomalias detectadas</p>
              </div>
            </div>
            <input type="checkbox" defaultChecked className="w-4 h-4 accent-primary cursor-pointer" />
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Eye size={20} className="text-text-secondary" />
                <div>
                  <h4 className="font-semibold text-text-primary">Temas</h4>
                  <p className="text-sm text-text-secondary">Tema escuro ativado</p>
                </div>
              </div>
              <Badge variant="success">Atual</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <CardTitle>Segurança</CardTitle>
          <CardDescription>Controle de acesso e proteção de dados</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Lock size={20} className="text-text-secondary" />
              <div>
                <h4 className="font-semibold text-text-primary">Autenticação de Dois Fatores</h4>
                <p className="text-sm text-text-secondary">Proteja sua conta com 2FA</p>
              </div>
            </div>
            <Badge variant="low">Desativado</Badge>
          </div>

          <div className="pt-4 border-t border-border">
            <Button variant="secondary">Ativar 2FA</Button>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card>
        <CardHeader>
          <CardTitle className="text-critical">Zona de Risco</CardTitle>
          <CardDescription>Ações irreversíveis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-critical/10 border border-critical/20 rounded-lg">
            <p className="text-sm text-text-secondary mb-3">
              Sair da sua conta. Você precisará fazer login novamente.
            </p>
            <Button variant="danger">
              <LogOut size={18} />
              Sair da Conta
            </Button>
          </div>

          <div className="p-4 bg-critical/10 border border-critical/20 rounded-lg">
            <p className="text-sm text-text-secondary mb-3">
              Deletar sua conta permanentemente. Esta ação não pode ser desfeita.
            </p>
            <Button variant="danger">Deletar Conta</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
