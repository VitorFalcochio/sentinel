'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { getAnomalies } from '@/services/data';
import { Anomaly } from '@/types';
import { AlertCircle, ChevronRight } from 'lucide-react';

export default function AnomaliesPage() {
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    riskLevel: 'all',
    status: 'open',
    type: 'all',
  });

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await getAnomalies('comp-1');
      setAnomalies(data);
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

  const getAnomalyTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      duplicate_payment: 'Pagamento Duplicado',
      recurring_charge: 'Cobrança Recorrente',
      unusual_increase: 'Aumento Anormal',
      unusual_supplier: 'Fornecedor Incomum',
    };
    return labels[type] || type;
  };

  const filteredAnomalies = anomalies.filter((anomaly) => {
    if (filters.riskLevel !== 'all' && anomaly.risk_level !== filters.riskLevel) return false;
    if (filters.status !== 'all' && anomaly.status !== filters.status) return false;
    if (filters.type !== 'all') return false;
    return true;
  });

  if (loading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Alertas</h1>
          <p className="text-text-secondary">Anomalias detectadas e aguardando revisão</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Alertas</h1>
        <p className="text-text-secondary">Anomalias detectadas e aguardando revisão</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Nível de Risco</label>
          <select
            value={filters.riskLevel}
            onChange={(e) => setFilters({ ...filters, riskLevel: e.target.value })}
            className="px-4 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:border-primary"
          >
            <option value="all">Todos</option>
            <option value="critical">Crítico</option>
            <option value="high">Alto</option>
            <option value="medium">Médio</option>
            <option value="low">Baixo</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Status</label>
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-4 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:border-primary"
          >
            <option value="open">Abertos</option>
            <option value="confirmed">Confirmados</option>
            <option value="dismissed">Descartados</option>
            <option value="resolved">Resolvidos</option>
            <option value="all">Todos</option>
          </select>
        </div>
      </div>

      {/* Anomalies List */}
      <div className="space-y-3">
        {filteredAnomalies.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <AlertCircle className="mx-auto text-text-secondary mb-4" size={48} />
              <h3 className="font-semibold mb-2">Nenhuma anomalia encontrada</h3>
              <p className="text-text-secondary mb-6">
                Nenhum alerta corresponde aos filtros selecionados.
              </p>
              <Button
                variant="secondary"
                onClick={() =>
                  setFilters({
                    riskLevel: 'all',
                    status: 'open',
                    type: 'all',
                  })
                }
              >
                Limpar Filtros
              </Button>
            </CardContent>
          </Card>
        ) : (
          filteredAnomalies.map((anomaly) => (
            <Link key={anomaly.id} href={`/app/anomalias/${anomaly.id}`}>
              <Card hover className="cursor-pointer">
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge variant={getRiskBadgeVariant(anomaly.risk_level)}>
                          {getRiskLabel(anomaly.risk_level)}
                        </Badge>
                        <span className="text-xs text-text-secondary">
                          {getAnomalyTypeLabel(anomaly.anomaly_type)}
                        </span>
                        <span className="text-xs text-text-secondary">
                          Confiança: {(anomaly.confidence_score * 100).toFixed(0)}%
                        </span>
                      </div>

                      <h3 className="font-semibold text-text-primary mb-2">{anomaly.title}</h3>
                      <p className="text-sm text-text-secondary line-clamp-2">{anomaly.explanation}</p>
                    </div>

                    <div className="ml-6 flex items-center gap-4">
                      {anomaly.potential_value && parseFloat(anomaly.potential_value) > 0 && (
                        <div className="text-right">
                          <p className="font-semibold text-primary">
                            R$ {parseFloat(anomaly.potential_value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </p>
                          <p className="text-xs text-text-secondary">Potencial</p>
                        </div>
                      )}

                      <ChevronRight className="text-text-secondary" size={20} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
