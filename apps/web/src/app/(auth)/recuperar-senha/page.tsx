'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { Button } from '@/components/Button';
import { CheckCircle } from 'lucide-react';

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { resetPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('E-mail é obrigatório');
      return;
    }

    try {
      setLoading(true);
      await resetPassword(email);
      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Erro ao enviar e-mail de recuperação'
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>E-mail Enviado</CardTitle>
          <CardDescription>Verifique sua caixa de entrada</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="flex justify-center">
            <CheckCircle size={48} className="text-primary" />
          </div>

          <div>
            <h3 className="font-semibold text-text-primary mb-2">
              Link de redefinição enviado para {email}
            </h3>
            <p className="text-text-secondary text-sm">
              Verifique seu e-mail e siga as instruções para redefinir sua senha.
            </p>
          </div>

          <Link href="/login">
            <Button variant="primary" size="lg" className="w-full">
              Voltar para Login
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recuperar Senha</CardTitle>
        <CardDescription>Digite seu e-mail para receber um link de recuperação</CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="mb-4 p-3 bg-critical/20 text-critical rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary transition-colors"
              required
              disabled={loading}
            />
          </div>

          <Button variant="primary" type="submit" size="lg" isLoading={loading} className="w-full">
            Enviar Link de Recuperação
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-border text-center text-text-secondary text-sm">
          Lembrou a senha?{' '}
          <Link href="/login" className="text-primary hover:text-primary-light transition">
            Voltar para login
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
