'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card } from '@/components/ui/card';
import { TrendingUp, Users, Target } from 'lucide-react';

export function KeyMetrics() {
  const { data } = useQuery({
    queryKey: ['financial'],
    queryFn: api.getFinancial,
  });

  const latestQuarter = data?.data[data.data.length - 1];
  const ytdRevenue = data?.data
    .filter(q => q.reporting_period.includes('2025'))
    .reduce((sum, q) => sum + (q.net_product_revenue || 0), 0) || 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-6">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-8 h-8 text-primary" />
          <div>
            <p className="text-sm text-gray-500">Latest Quarter</p>
            <p className="text-2xl font-bold text-primary">
              ${((latestQuarter?.net_product_revenue || 0) / 1000000).toFixed(1)}M
            </p>
            <p className="text-xs text-gray-500">{latestQuarter?.reporting_period}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-3">
          <Target className="w-8 h-8 text-accent" />
          <div>
            <p className="text-sm text-gray-500">2025 YTD Revenue</p>
            <p className="text-2xl font-bold text-accent">
              ${(ytdRevenue / 1000000).toFixed(1)}M
            </p>
            <p className="text-xs text-gray-500">Q1-Q3 2025</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-3">
          <Users className="w-8 h-8 text-green-600" />
          <div>
            <p className="text-sm text-gray-500">Payer Coverage</p>
            <p className="text-2xl font-bold text-green-600">
              {latestQuarter?.commercial_coverage_pct || 0}%
            </p>
            <p className="text-xs text-gray-500">U.S. Lives Covered</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
