import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import type { DashboardMetric } from '../../types/dashboard';

interface StatCardProps {
  metric: DashboardMetric;
}

function StatCard({ metric }: StatCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{metric.title}</p>
      <p className="mt-2 text-2xl font-semibold text-slate-900">{metric.value}</p>
      <p
        className={`mt-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
          metric.positive
            ? 'bg-emerald-50 text-emerald-600'
            : 'bg-rose-50 text-rose-600'
        }`}
      >
        {metric.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {metric.trend}
      </p>
    </article>
  );
}

export default StatCard;
