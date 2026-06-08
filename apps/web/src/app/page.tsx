'use client';

import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/Button';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { AlertCircle, Shield, TrendingUp, Eye } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-center mb-6">
            <Badge variant="success">Defesa Financeira Ativa</Badge>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-center mb-6 leading-tight">
            Encontre perdas.{' '}
            <span className="text-gradient">Bloqueie riscos.</span>
            <br />
            Proteja sua empresa.
          </h1>

          <p className="text-xl text-text-secondary text-center mb-12 max-w-2xl mx-auto leading-relaxed">
            A Sentinel analisa seus dados financeiros em segundos e identifica pagamentos duplicados, cobranças
            indevidas, despesas fora do padrão e oportunidades de recuperação de valores.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link href="/cadastro">
              <Button variant="primary" size="lg">
                Começar Análise
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="secondary" size="lg">
                Acessar Conta
              </Button>
            </Link>
          </div>

          {/* Dashboard preview */}
          <div className="bg-surface-elevated rounded-lg border border-border overflow-hidden shadow-2xl">
            <div className="h-96 bg-gradient-to-b from-surface via-surface-elevated to-background flex items-center justify-center text-text-secondary">
              <div className="text-center">
                <p className="mb-2">Dashboard Sentinel</p>
                <p className="text-sm">[Visualização do painel de análise]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface/50 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Como a Sentinel Funciona</h2>
            <p className="text-text-secondary text-lg">Três etapas para descobrir seus riscos financeiros</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: 'Envie seus dados',
                description: 'Faça upload de um arquivo CSV com suas transações financeiras de qualquer período.',
              },
              {
                icon: AlertCircle,
                title: 'Análise em tempo real',
                description:
                  'Nosso motor de inteligência detecta padrões, duplicidades e anomalias automaticamente.',
              },
              {
                icon: Shield,
                title: 'Tome ação',
                description:
                  'Visualize cada alerta, confirme riscos e recupere valores com segurança e confiança.',
              },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card key={idx} className="border-border">
                  <CardContent>
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <CardTitle className="mb-2">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sentinel Recover Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="info">Sentinel Recover</Badge>
              <h2 className="text-4xl font-bold mt-4 mb-6">Recupere valores perdidos</h2>
              <p className="text-text-secondary text-lg mb-6 leading-relaxed">
                O módulo Recover da Sentinel identifica automaticamente:
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  'Pagamentos duplicados e cobranças repetidas',
                  'Cobranças recorrentes desnecessárias',
                  'Aumentos anormais de despesas',
                  'Fornecedores incomuns ou suspeitos',
                  'Padrões de risco que merecem revisão',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span className="text-text-primary">{item}</span>
                  </li>
                ))}
              </ul>

              <Link href="/cadastro">
                <Button variant="primary" size="lg">
                  Iniciar Análise
                </Button>
              </Link>
            </div>

            <div className="bg-gradient-to-br from-surface via-surface-elevated to-background rounded-lg border border-border p-8 h-96 flex items-center justify-center">
              <div className="text-center text-text-secondary">
                <TrendingUp size={48} className="mx-auto mb-4 text-primary" />
                <p>Gráficos e métricas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Privacy Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface/50 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Segurança e Privacidade</h2>
            <p className="text-text-secondary text-lg">
              Seus dados estão protegidos com os mais altos padrões de segurança.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Criptografia End-to-End',
                description:
                  'Todos os dados são criptografados em trânsito e em repouso usando protocolos modernos.',
              },
              {
                title: 'Isolamento por Empresa',
                description:
                  'Seus dados nunca são acessíveis por outras organizações. Isolamento total garantido.',
              },
              {
                title: 'Conformidade Regulatória',
                description:
                  'Sentinel segue LGPD, GDPR e regulações de proteção de dados internacionais.',
              },
              {
                title: 'Sem Acesso a Terceiros',
                description:
                  'Seus dados financeiros não são compartilhados com terceiros sob nenhuma circunstância.',
              },
            ].map((item, idx) => (
              <Card key={idx}>
                <CardTitle className="text-lg mb-2">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Veja o risco antes do prejuízo</h2>
          <p className="text-text-secondary text-lg mb-12">
            Milhares de empresas já usam a Sentinel para proteger seus recursos financeiros. Seja a próxima.
          </p>

          <Link href="/cadastro">
            <Button variant="primary" size="lg">
              Criar Conta Grátis
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8 bg-surface/50">
        <div className="max-w-6xl mx-auto text-center text-text-secondary text-sm">
          <p>© 2024 Sentinel. Todos os direitos reservados.</p>
          <p className="mt-2">
            Veja o risco antes do prejuízo.
          </p>
        </div>
      </footer>
    </main>
  );
}
