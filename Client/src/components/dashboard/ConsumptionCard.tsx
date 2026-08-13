import { useCalculatorContext } from '../../context/calculatorContextStore';
import { getLatestCalculationSummary } from '../../utils/calculatorSelectors';
import { formatNumber } from '../../utils/formatters';

function ConsumptionCard() {
  const { latestCalculation } = useCalculatorContext();
  const latestSummary = getLatestCalculationSummary(latestCalculation);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">Consumption Snapshot</p>
      <p className="mt-1 text-3xl font-semibold text-slate-900">
        {latestSummary ? `${formatNumber(latestSummary.unitsConsumed)} kWh` : '412 kWh'}
      </p>
      <p className="mt-2 text-sm text-emerald-600">
        {latestSummary
          ? `Daily average ${formatNumber(latestSummary.dailyAverage)} kWh.`
          : '6.7% reduction compared to last month.'}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-slate-500">Calculation Mode</dt>
          <dd className="font-medium text-slate-900">
            {latestCalculation ? latestCalculation.result.mode : 'Quick estimate'}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Billing Period</dt>
          <dd className="font-medium text-slate-900">
            {latestSummary ? `${latestCalculation?.result.billingDays ?? 0} days` : '30 days'}
          </dd>
        </div>
      </dl>
    </section>
  );
}

export default ConsumptionCard;
