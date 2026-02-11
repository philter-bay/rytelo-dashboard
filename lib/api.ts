const API_BASE = 'http://3.144.96.197:3000';

export interface FinancialPerformance {
  id: string;
  reporting_period: string;
  net_product_revenue: number | null;
  commercial_coverage_pct: number | null;
  period_start_date: string | null;
}

export interface InsightResponse {
  analysis: string;
  data_points_used: number;
  generated_at: string;
}

export const api = {
  getFinancial: async (): Promise<{ data: FinancialPerformance[]; count: number }> => {
    const res = await fetch(`${API_BASE}/api/financial`);
    return res.json();
  },
  
  analyzeRevenue: async (): Promise<InsightResponse> => {
    const res = await fetch(`${API_BASE}/api/insights/analyze-revenue`, {
      method: 'POST',
    });
    return res.json();
  },
  
  askQuestion: async (question: string): Promise<InsightResponse> => {
    const res = await fetch(`${API_BASE}/api/insights/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });
    return res.json();
  },
};
