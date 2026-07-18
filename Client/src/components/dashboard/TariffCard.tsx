import { useCalculatorContext } from '../../context/calculatorContextStore';
import { getLatestCalculationSummary } from '../../utils/calculatorSelectors';
import { formatNumber, formatRegimeLabel } from '../../utils/formatters';

function TariffCard() {
  const { latestCalculation } = useCalculatorContext();
  const latestSummary = getLatestCalculationSummary(latestCalculation);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">Active Tariff Tier</p>
      <p className="mt-1 text-3xl font-semibold text-slate-900">
        {latestSummary ? formatRegimeLabel(latestSummary.regime) : 'Tier 3'}
      </p>
      <p className="mt-2 text-sm text-slate-500">
        {latestSummary
          ? 'Derived from your latest domestic block tariff calculation.'
          : 'Current bracket 301-600 units for domestic usage.'}
      </p>

      <div className="mt-5 rounded-xl bg-blue-50 p-3 text-xs text-blue-700">
        {latestSummary?.unitsUntilNextThreshold === null
          ? 'Highest domestic consumption category'
          : `Limit remaining before next tier: ${formatNumber(
              latestSummary?.unitsUntilNextThreshold ?? 0,
            )} kWh.`}
      </div>
    </section>
  );
}

export default TariffCard;
