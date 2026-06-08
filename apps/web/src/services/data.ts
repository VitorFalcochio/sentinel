import { DashboardMetrics, Anomaly, Transaction } from '@/types';

export const mockMetrics: DashboardMetrics = {
  total_analyzed: '2450000.00',
  potentially_recoverable: '89500.00',
  alert_count: 23,
  critical_alerts: 3,
};

export const mockAnomalies: Anomaly[] = [
  {
    id: '1',
    company_id: 'comp-1',
    primary_transaction_id: 'txn-1',
    anomaly_type: 'duplicate_payment',
    risk_level: 'critical',
    risk_score: 92,
    confidence_score: 0.98,
    potential_value: '15000.00',
    title: 'Possível pagamento duplicado',
    explanation:
      'Identificados dois pagamentos com o mesmo fornecedor (Tech Solutions), mesmo valor (R$ 15.000,00) e datas próximas (5 dias de diferença).',
    recommended_action: 'Revisar com o departamento de contas a pagar',
    status: 'open',
    metadata: {
      related_transactions: ['txn-1', 'txn-2'],
      supplier: 'Tech Solutions',
      amount: '15000.00',
    },
    created_at: '2024-06-01T10:30:00Z',
    updated_at: '2024-06-01T10:30:00Z',
    resolved_at: null,
  },
  {
    id: '2',
    company_id: 'comp-1',
    primary_transaction_id: 'txn-15',
    anomaly_type: 'recurring_charge',
    risk_level: 'high',
    risk_score: 65,
    confidence_score: 0.85,
    potential_value: '0.00',
    title: 'Cobrança recorrente detectada',
    explanation:
      'Cloud Services cobra mensalmente R$ 8.500,00. Detectadas 7 ocorrências nos últimos 7 meses.',
    recommended_action: 'Verificar se o serviço ainda está em uso',
    status: 'open',
    metadata: {
      frequency: 'monthly',
      occurrences: 7,
      supplier: 'Cloud Services',
    },
    created_at: '2024-06-02T14:15:00Z',
    updated_at: '2024-06-02T14:15:00Z',
    resolved_at: null,
  },
  {
    id: '3',
    company_id: 'comp-1',
    primary_transaction_id: 'txn-32',
    anomaly_type: 'unusual_increase',
    risk_level: 'high',
    risk_score: 71,
    confidence_score: 0.79,
    potential_value: '12300.00',
    title: 'Aumento anormal de despesa',
    explanation:
      'Consultoria Estratégica: média histórica R$ 18.000,00, última cobrança R$ 30.300,00 (68% acima da média).',
    recommended_action: 'Validar aumento com responsável do contrato',
    status: 'open',
    metadata: {
      historical_average: '18000.00',
      current_amount: '30300.00',
      increase_percentage: 68,
      supplier: 'Consultoria Estratégica',
    },
    created_at: '2024-06-03T09:45:00Z',
    updated_at: '2024-06-03T09:45:00Z',
    resolved_at: null,
  },
  {
    id: '4',
    company_id: 'comp-1',
    primary_transaction_id: 'txn-48',
    anomaly_type: 'unusual_supplier',
    risk_level: 'medium',
    risk_score: 42,
    confidence_score: 0.72,
    potential_value: '0.00',
    title: 'Fornecedor incomum',
    explanation:
      'Primeira transação com GlobalTech Solutions por R$ 42.500,00. Valor acima do limite configurado.',
    recommended_action: 'Verificar cadastro e validação de fornecedor',
    status: 'open',
    metadata: {
      supplier: 'GlobalTech Solutions',
      first_transaction: true,
      amount: '42500.00',
    },
    created_at: '2024-06-04T11:20:00Z',
    updated_at: '2024-06-04T11:20:00Z',
    resolved_at: null,
  },
];

export const mockRecentTransactions: Transaction[] = [
  {
    id: 'txn-1',
    company_id: 'comp-1',
    import_id: 'imp-1',
    external_id: '2024-06-001',
    transaction_date: '2024-05-15',
    description: 'Pagamento Tech Solutions - Software License',
    normalized_description: 'pagamento tech solutions software license',
    supplier_name: 'Tech Solutions',
    normalized_supplier_name: 'tech solutions',
    supplier_document: '12345678901234',
    amount: '15000.00',
    transaction_type: 'credit',
    category: 'Software',
    payment_method: 'transfer',
    reference: 'REF-2024-05-001',
    metadata: {},
    created_at: '2024-06-01T08:00:00Z',
  },
  {
    id: 'txn-2',
    company_id: 'comp-1',
    import_id: 'imp-1',
    external_id: '2024-06-002',
    transaction_date: '2024-05-20',
    description: 'Pagamento Tech Solutions - Software License',
    normalized_description: 'pagamento tech solutions software license',
    supplier_name: 'Tech Solutions',
    normalized_supplier_name: 'tech solutions',
    supplier_document: '12345678901234',
    amount: '15000.00',
    transaction_type: 'credit',
    category: 'Software',
    payment_method: 'transfer',
    reference: 'REF-2024-05-002',
    metadata: {},
    created_at: '2024-06-01T08:05:00Z',
  },
];

export async function getDashboardMetrics(companyId: string): Promise<DashboardMetrics> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return mockMetrics;
}

export async function getAnomalies(companyId: string): Promise<Anomaly[]> {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return mockAnomalies;
}

export async function getAnomalyById(companyId: string, anomalyId: string): Promise<Anomaly | null> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return mockAnomalies.find((a) => a.id === anomalyId) || null;
}

export async function getTransactionsByAnomalyId(
  companyId: string,
  anomalyId: string
): Promise<Transaction[]> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const anomaly = mockAnomalies.find((a) => a.id === anomalyId);
  if (!anomaly) return [];
  const relatedIds = (anomaly.metadata.related_transactions as string[]) || [anomaly.primary_transaction_id];
  return mockRecentTransactions.filter((t) => relatedIds.includes(t.id));
}
