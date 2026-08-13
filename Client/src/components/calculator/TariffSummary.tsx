import type { ElectricityBillResult } from '../../types/billing';
import { formatCurrency, formatNumber, formatRegimeLabel } from '../../utils/formatters';

interface TariffSummaryProps {
  result: ElectricityBillResult;
}

function TariffSummary({ result }: TariffSummaryProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <article className="rounded-xl bg-slate-50 p-3">
        <p className="text-xs uppercase tracking-wide text-slate-500">Total Estimated Bill</p>
        <p className="mt-1 text-xl font-semibold text-slate-900">{formatCurrency(result.totalCharge)}</p>
      </article>
      <article className="rounded-xl bg-slate-50 p-3">
        <p className="text-xs uppercase tracking-wide text-slate-500">Energy Charge</p>
        <p className="mt-1 text-lg font-semibold text-slate-900">{formatCurrency(result.energyCharge)}</p>
      </article>
      <article className="rounded-xl bg-slate-50 p-3">
        <p className="text-xs uppercase tracking-wide text-slate-500">Fixed Charge</p>
        <p className="mt-1 text-lg font-semibold text-slate-900">{formatCurrency(result.fixedCharge)}</p>
      </article>
      <article className="rounded-xl bg-slate-50 p-3">
        <p className="text-xs uppercase tracking-wide text-slate-500">Units Consumed</p>
        <p className="mt-1 text-lg font-semibold text-slate-900">{formatNumber(result.unitsConsumed)} kWh</p>
      </article>
      <article className="rounded-xl bg-slate-50 p-3">
        <p className="text-xs uppercase tracking-wide text-slate-500">Billing Days</p>
        <p className="mt-1 text-lg font-semibold text-slate-900">{result.billingDays}</p>
      </article>
      <article className="rounded-xl bg-slate-50 p-3">
        <p className="text-xs uppercase tracking-wide text-slate-500">Daily Average</p>
        <p className="mt-1 text-lg font-semibold text-slate-900">{formatNumber(result.dailyAverage)} kWh</p>
      </article>
      <article className="rounded-xl bg-slate-50 p-3">
        <p className="text-xs uppercase tracking-wide text-slate-500">Tariff Regime</p>
        <p className="mt-1 text-lg font-semibold text-slate-900">{formatRegimeLabel(result.regime)}</p>
      </article>
      <article className="rounded-xl bg-slate-50 p-3">
        <p className="text-xs uppercase tracking-wide text-slate-500">Tariff Effective Date</p>
        <p className="mt-1 text-lg font-semibold text-slate-900">{result.tariffEffectiveDate}</p>
      </article>
      <article className="rounded-xl bg-slate-50 p-3">
        <p className="text-xs uppercase tracking-wide text-slate-500">Next Threshold</p>
        {result.nextThreshold === null ? (
          <p className="mt-1 text-sm font-semibold text-slate-900">Highest domestic consumption category</p>
        ) : (
          <>
            <p className="mt-1 text-lg font-semibold text-slate-900">{formatNumber(result.nextThreshold)} kWh</p>
            <p className="text-xs text-slate-600">
              Remaining: {formatNumber(result.unitsUntilNextThreshold ?? 0)} kWh
            </p>
          </>
        )}
      </article>
    </div>
  );
}

export default TariffSummary;
