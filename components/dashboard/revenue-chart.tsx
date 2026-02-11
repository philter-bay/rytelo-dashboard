'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function RevenueChart() {
  const { data, isLoading } = useQuery({
    queryKey: ['financial'],
    queryFn: api.getFinancial,
  });

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse">Loading financial data...</div>
      </Card>
    );
  }

  const chartData = data?.data.map(item => ({
    period: item.reporting_period,
    revenue: item.net_product_revenue ? item.net_product_revenue / 1000000 : 0,
  })) || [];

  return (
    <Card className="p-6">
      <h3 className="text-xl font-bold mb-4 text-primary">Revenue Trajectory (Q1 2024 - Q3 2025)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#d9d9d9" />
          <XAxis dataKey="period" stroke="#434343" />
          <YAxis stroke="#434343" />
          <Tooltip />
          <Line type="monotone" dataKey="revenue" stroke="#1e1e85" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
      <div className="mt-4 text-sm text-gray-500">
        <span className="font-medium">Total Records:</span> {data?.count || 0} quarters
      </div>
    </Card>
  );
}
