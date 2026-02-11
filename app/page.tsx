import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { AIInsights } from '@/components/dashboard/ai-insights';
import { KeyMetrics } from '@/components/dashboard/key-metrics';

export default function DashboardPage() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-black text-primary">Rytelo Intelligence</h1>
          <p className="text-gray-500">AI-Powered Biotech Intelligence Platform</p>
        </div>

        {/* Key Metrics */}
        <KeyMetrics />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <RevenueChart />
          <AIInsights />
        </div>
      </div>
    </div>
  );
}
