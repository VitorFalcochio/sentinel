export interface Company {
  id: string;
  name: string;
  document: string | null;
  sector: string | null;
  employee_range: string | null;
  monthly_transaction_range: string | null;
  financial_system: string | null;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Profile {
  id: string;
  auth_user_id: string;
  company_id: string;
  name: string;
  email: string;
  role: string;
  job_title: string | null;
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  company_id: string;
  import_id: string;
  external_id: string | null;
  transaction_date: string;
  description: string;
  normalized_description: string;
  supplier_name: string;
  normalized_supplier_name: string;
  supplier_document: string | null;
  amount: string;
  transaction_type: string;
  category: string | null;
  payment_method: string | null;
  reference: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface Anomaly {
  id: string;
  company_id: string;
  primary_transaction_id: string;
  anomaly_type: string;
  risk_level: 'low' | 'medium' | 'high' | 'critical';
  risk_score: number;
  confidence_score: number;
  potential_value: string;
  title: string;
  explanation: string;
  recommended_action: string;
  status: 'open' | 'confirmed' | 'dismissed' | 'resolved';
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
}

export interface DashboardMetrics {
  total_analyzed: string;
  potentially_recoverable: string;
  alert_count: number;
  critical_alerts: number;
}

export interface Import {
  id: string;
  company_id: string;
  uploaded_by: string;
  original_filename: string;
  storage_path: string;
  source_type: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  row_count: number;
  processed_rows: number;
  failed_rows: number;
  column_mapping: Record<string, unknown> | null;
  error_message: string | null;
  created_at: string;
  processed_at: string | null;
}
