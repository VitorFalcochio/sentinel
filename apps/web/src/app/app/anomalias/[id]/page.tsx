'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Card';
import { Button } from '@/components/Button';
import { Badge } from '@/components/Badge';
import { getAnomalyById, getTransactionsByAnomalyId } from '@/services/data';
import { Anomaly, Transaction } from '@/types';
import { ChevronLeft, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export default function AnomalyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const anomalyId = params.id as string;

  const [anomaly, setAnomaly] = useState<Anomaly | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [action, setAction] = useState<'confirm' | 'dismiss' | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [anomalyData, transactionsData] = await Promise.all([
        getAnomalyById('comp-1', anomalyId),
        getTransactionsByAnomalyId('comp-1', anomalyId),
      ]);
      setAnomaly(anomalyData);
      setTransactions(transactionsData);
      setLoading(false);
    };

    loadData();
  }, [anomalyId]);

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

  const handleAction = async (actionType: 'confirm' | 'dismiss') => {
    setAction(actionType);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setAction(null);
    router.push('/app/anomalias');
  };

  if (loading || !anomaly) {
    return (
      <div className="space-y-6">
        <Link href="/app/anomalias" className="flex items-center gap-2 text-text-secondary hover:text-text-primary">
          <ChevronLeft size={20} />
          Voltar
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link href="/app/anomalias" className="flex items-center gap-2 text-text-secondary hover:text-text-primary">
        <ChevronLeft size={20} />
        Voltar para Alertas
      </Link>

      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <Badge variant={getRiskBadgeVariant(anomaly.risk_level)}>
            {getRiskLabel(anomaly.risk_level)}
          </Badge>
          {anomaly.status === 'open' && (
            <Badge variant="warning">
              Aberto
            </Badge>
          )}
        </div>
        <h1 className="text-4xl font-bold mb-2">{anomaly.title}</h1>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Summary Card */}
          <Card>
            <CardHeader>
              <CardTitle>Resumo da Anomalia</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm text-text-secondary mb-1">Explicação</label>
                <p className="text-text-primary leading-relaxed">{anomaly.explanation}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Pontuação de Risco</label>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-primary">{anomaly.risk_score}</span>
                    <span className="text-sm text-text-secondary">/100</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-text-secondary mb-1">Confiança</label>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-primary">
                      {(anomaly.confidence_score * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>

              {anomaly.potential_value && parseFloat(anomaly.potential_value) > 0 && (
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Valor Potencial</label>
                  <p className="text-2xl font-bold text-primary">
                    R$ {parseFloat(anomaly.potential_value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-border">
                <label className="block text-sm text-text-secondary mb-2">Ação Recomendada</label>
                <p className="text-text-primary bg-surface-elevated p-3 rounded-lg">
                  {anomaly.recommended_action}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Related Transactions */}
          {transactions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Transações Relacionadas</CardTitle>
                <CardDescription>Evidências que geraram este alerta</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transactions.map((txn) => (
                    <div key={txn.id} className="p-3 bg-surface rounded-lg border border-border">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-text-primary">{txn.description}</p>
                          <p className="text-sm text-text-secondary">
                            {new Date(txn.transaction_date).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                        <p className="font-semibold text-primary">
                          R$ {parseFloat(txn.amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </p>
                      </div>

                      {txn.supplier_name && (
                        <p className="text-sm text-text-secondary">
                          Fornecedor: <span className="text-text-primary">{txn.supplier_name}</span>
                        </p>
                      )}

                      {txn.reference && (
                        <p className="text-sm text-text-secondary">
                          Referência: <span className="text-text-primary">{txn.reference}</span>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Privacy Notice */}
          <div className="bg-info/10 border border-info/20 rounded-lg p-4">
            <p className="text-sm text-info">
              <strong>Aviso:</strong> A Sentinel identifica padrões e situações que merecem revisão. Um alerta não
              representa confirmação de fraude, erro ou cobrança indevida. Sempre valide com seu departamento de
              finanças antes de tomar qualquer ação.
            </p>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Ações</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => handleAction('confirm')}
                isLoading={action === 'confirm'}
                disabled={action !== null}
              >
                <CheckCircle size={18} />
                Confirmar Risco
              </Button>

              <Button
                variant="secondary"
                size="lg"
                className="w-full"
                onClick={() => handleAction('dismiss')}
                isLoading={action === 'dismiss'}
                disabled={action !== null}
              >
                <XCircle size={18} />
                Descartar Alerta
              </Button>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informações</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <label className="text-text-secondary">Detectado em</label>
                <p className="text-text-primary font-medium">
                  {new Date(anomaly.created_at).toLocaleDateString('pt-BR')}
                </p>
              </div>

              <div>
                <label className="text-text-secondary">Tipo</label>
                <p className="text-text-primary font-medium capitalize">{anomaly.anomaly_type.replace(/_/g, ' ')}</p>
              </div>

              <div>
                <label className="text-text-secondary">Status</label>
                <p className="text-text-primary font-medium capitalize">{anomaly.status}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
