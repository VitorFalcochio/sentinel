'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { Button } from '@/components/Button';
import { validatePassword } from '@/lib/validation';
import { CheckCircle } from 'lucide-react';

export default function RedefinirSenhaPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const { updatePassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validatePassword(password)) {
      setError('Senha deve ter no mínimo 8 caracteres, incluindo letra maiúscula, minúscula e número');
      return;
    }

    if (password !== confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    try {
      setLoading(true);
      await updatePassword(password);
      setSuccess(true);
      setTimeout(() => router.push('/login'), 3000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Erro ao redefinir senha'
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Senha Redefinida</CardTitle>
          <CardDescription>Sua senha foi alterada com sucesso</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="flex justify-center">
            <CheckCircle size={48} className="text-primary" />
          </div>

          <div>
            <h3 className="font-semibold text-text-primary mb-2">
              Sua senha foi redefinida com sucesso!
            </h3>
            <p className="text-text-secondary text-sm">
              Você será redirecionado para o login em alguns segundos...
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Redefinir Senha</CardTitle>
        <CardDescription>Digite sua nova senha</CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="mb-4 p-3 bg-critical/20 text-critical rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Nova Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary transition-colors"
              required
              disabled={loading}
            />
            <p className="text-xs text-text-secondary mt-1">
              Mínimo 8 caracteres com letra maiúscula, minúscula e número
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Confirmar Senha
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary transition-colors"
              required
              disabled={loading}
            />
          </div>

          <Button variant="primary" type="submit" size="lg" isLoading={loading} className="w-full">
            Redefinir Senha
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
