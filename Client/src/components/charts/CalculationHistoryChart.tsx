import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { CalculationHistoryEntry } from '../../types/billing';
import { formatChartCurrency, formatChartDateLabel } from '../../utils/chartFormatters';

interface CalculationHistoryChartProps {
  history: CalculationHistoryEntry[];
  metric: 'units' | 'bill';
}

interface TooltipPayloadItem {
  value?: string | number;
}

interface HistoryTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
  metric: 'units' | 'bill';
}

function HistoryTooltip({ active, payload, label, metric }: HistoryTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const value = Number(payload[0].value ?? 0);

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-md">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="text-sm font-semibold text-slate-900">
        {metric === 'bill' ? formatChartCurrency(value) : `${value.toFixed(2)} kWh`}
      </p>
    </div>
  );
}

function CalculationHistoryChart({ history, metric }: CalculationHistoryChartProps) {
  if (history.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500">
        No recent calculations to chart yet.
      </div>
    );
  }

  const chartData = [...history]
    .slice(0, 8)
    .reverse()
    .map((entry) => ({
      label: formatChartDateLabel(entry.calculatedAt),
      units: entry.result.unitsConsumed,
      bill: entry.result.totalCharge,
    }));

  const yTickFormatter = metric === 'bill' ? (value: number) => `${Math.round(value / 1000)}k` : undefined;

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ left: 10, right: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
          <YAxis stroke="#64748b" fontSize={12} tickFormatter={yTickFormatter} />
          <Tooltip content={<HistoryTooltip metric={metric} />} />
          <Line
            type="monotone"
            dataKey={metric}
            stroke="#2563EB"
            strokeWidth={3}
            dot={{ r: 3, strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CalculationHistoryChart;
