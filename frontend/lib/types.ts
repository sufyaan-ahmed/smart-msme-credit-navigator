export interface Report {
  id: string;
  creditScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  cashflow: CashflowData;
  riskFactors: RiskFactor[];
  stats: StatsData;
}

export interface CashflowData {
  dates: string[];
  income: number[];
  expenses: number[];
}

export interface RiskFactor {
  type: 'positive' | 'negative';
  label: string;
  description: string;
}

export interface StatsData {
  monthlyRevenue: number;
  monthlyExpenses: number;
  trend: number;
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'uploaded' | 'analyzing' | 'error';
  progress?: number;
}
