'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { Button } from '@/components/Button';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { signIn } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('E-mail e senha são obrigatórios');
      return;
    }

    try {
      setLoading(true);
      await signIn(email, password);
      router.push('/app');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Erro ao fazer login. Verifique suas credenciais.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Acessar Conta</CardTitle>
        <CardDescription>Digite seus dados para entrar na Sentinel</CardDescription>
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

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary transition-colors"
              required
              disabled={loading}
            />
          </div>

          <Link href="/recuperar-senha" className="text-sm text-primary hover:text-primary-light">
            Esqueceu a senha?
          </Link>

          <Button variant="primary" type="submit" size="lg" isLoading={loading} className="w-full">
            Entrar
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-center text-text-secondary text-sm">
            Não tem conta?{' '}
            <Link href="/cadastro" className="text-primary hover:text-primary-light transition">
              Crie uma
            </Link>
          </p>
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => {
              setEmail('demo@sentinel.com');
              setPassword('demo123');
            }}
            className="w-full text-center text-xs text-text-secondary hover:text-text-primary transition"
          >
            Usar credenciais de demonstração
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
