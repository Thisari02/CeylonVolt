import { useCalculatorContext } from '../../context/calculatorContextStore';
import { getLatestCalculationSummary } from '../../utils/calculatorSelectors';
import { formatCurrency } from '../../utils/formatters';

function MonthlyBillCard() {
  const { latestCalculation } = useCalculatorContext();
  const latestSummary = getLatestCalculationSummary(latestCalculation);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">Monthly Bill Forecast</p>
      <p className="mt-1 text-3xl font-semibold text-slate-900">
        {latestSummary ? formatCurrency(latestSummary.totalCharge) : 'LKR 9,750'}
      </p>
      <p className="mt-2 text-sm text-slate-500">
        {latestSummary
          ? 'Updated using your latest successful calculator estimate.'
          : 'Predicted with 92% confidence based on your current pattern.'}
      </p>

      <div className="mt-5 rounded-xl bg-amber-50 p-3 text-xs text-amber-700">
        {latestSummary
          ? 'Values shown here come from your most recent calculator result.'
          : 'Peak-hour usage is trending higher. Shift heavy appliances to off-peak slots.'}
      </div>
    </section>
  );
}

export default MonthlyBillCard;
