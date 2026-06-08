'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { Button } from '@/components/Button';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 500));

    setLoading(false);
    router.push('/app');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Acessar Conta</CardTitle>
        <CardDescription>Digite seus dados para entrar na Sentinel</CardDescription>
      </CardHeader>

      <CardContent>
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
            />
          </div>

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
