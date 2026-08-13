import CalculationHistoryChart from '../charts/CalculationHistoryChart';
import { useCalculatorContext } from '../../context/calculatorContextStore';

function ConsumptionChartCard() {
  const { recentCalculations } = useCalculatorContext();

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">Consumption Trend</p>
          <h2 className="text-lg font-semibold text-slate-900">Recent Calculated Units</h2>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          Last 8 calculations
        </span>
      </div>

      <CalculationHistoryChart history={recentCalculations} metric="units" />
    </section>
  );
}

export default ConsumptionChartCard;
