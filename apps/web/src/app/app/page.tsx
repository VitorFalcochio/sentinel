'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { Button } from '@/components/Button';
import { Badge } from '@/components/Badge';
import { getDashboardMetrics, getAnomalies } from '@/services/data';
import { DashboardMetrics, Anomaly } from '@/types';
import { AlertCircle, TrendingUp, FileText, CheckCircle, AlertTriangle } from 'lucide-react';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [metricsData, anomaliesData] = await Promise.all([
        getDashboardMetrics('comp-1'),
        getAnomalies('comp-1'),
      ]);
      setMetrics(metricsData);
      setAnomalies(anomaliesData);
      setLoading(false);
    };

    loadData();
  }, []);

  const getRiskBadgeVariant = (level: string) => {
    switch (level) {
      case 'critical':
        return 'critical';
      case 'high':
        return 'high';
      case 'medium':
        return 'medium';
      default:
        return 'low';
    }
  };

  const getRiskLabel = (level: string) => {
    switch (level) {
      case 'critical':
        return 'Crítico';
      case 'high':
        return 'Alto';
      case 'medium':
        return 'Médio';
      default:
        return 'Baixo';
    }
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Visão Geral</h1>
            <p className="text-text-secondary">Análise consolidada de sua empresa</p>
          </div>
        </div>

        {/* Loading skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-surface-elevated border border-border rounded-lg h-32 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Visão Geral</h1>
          <p className="text-text-secondary">Análise consolidada de sua empresa</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <CardDescription className="mb-2">Valor Analisado</CardDescription>
                <p className="text-2xl font-bold">
                  R$ {metrics ? parseFloat(metrics.total_analyzed).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '0,00'}
                </p>
              </div>
              <TrendingUp className="text-primary" size={32} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <CardDescription className="mb-2">Potencialmente Recuperável</CardDescription>
                <p className="text-2xl font-bold">
                  R$ {metrics ? parseFloat(metrics.potentially_recoverable).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '0,00'}
                </p>
              </div>
              <CheckCircle className="text-primary" size={32} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <CardDescription className="mb-2">Alertas Abertos</CardDescription>
                <p className="text-2xl font-bold">{metrics?.alert_count || 0}</p>
              </div>
              <AlertCircle className="text-high" size={32} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <CardDescription className="mb-2">Críticos</CardDescription>
                <p className="text-2xl font-bold">{metrics?.critical_alerts || 0}</p>
              </div>
              <AlertTriangle className="text-critical" size={32} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link href="/app/importacoes/nova">
          <Card hover className="cursor-pointer">
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                  <FileText className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Importar Transações</h3>
                  <p className="text-sm text-text-secondary">Envie um novo CSV para análise</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/app/anomalias">
          <Card hover className="cursor-pointer">
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-high/10">
                  <AlertCircle className="text-high" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold">Ver Alertas</h3>
                  <p className="text-sm text-text-secondary">Analise todas as anomalias detectadas</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent Alerts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Alertas Recentes</h2>
          <Link href="/app/anomalias">
            <Button variant="ghost" size="sm">
              Ver Tudo
            </Button>
          </Link>
        </div>

        <div className="space-y-3">
          {anomalies.slice(0, 5).map((anomaly) => (
            <Link key={anomaly.id} href={`/app/anomalias/${anomaly.id}`}>
              <Card hover className="cursor-pointer">
                <CardContent className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant={getRiskBadgeVariant(anomaly.risk_level)}>
                        {getRiskLabel(anomaly.risk_level)}
                      </Badge>
                      <span className="font-semibold text-text-primary">{anomaly.title}</span>
                    </div>
                    <p className="text-sm text-text-secondary line-clamp-1">{anomaly.explanation}</p>
                  </div>
                  {anomaly.potential_value && (
                    <div className="text-right ml-4">
                      <p className="font-semibold text-primary">
                        R$ {parseFloat(anomaly.potential_value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                      <p className="text-xs text-text-secondary">Potencial</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
