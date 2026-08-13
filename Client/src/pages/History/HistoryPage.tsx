import CalculationHistoryChart from '../../components/charts/CalculationHistoryChart';
import PageIntro from '../../components/common/PageIntro';
import { useCalculatorContext } from '../../context/calculatorContextStore';

function HistoryPage() {
  const { recentCalculations, clearHistory } = useCalculatorContext();

  return (
    <div className="space-y-4">
      <PageIntro
        title="Usage History"
        subtitle="Track your recent bill estimates and compare changes over time."
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Estimated Bill History</h2>
            <p className="text-sm text-slate-500">Based on your latest calculator runs.</p>
          </div>
          <button
            type="button"
            onClick={clearHistory}
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Clear History
          </button>
        </div>

        <CalculationHistoryChart history={recentCalculations} metric="bill" />
      </section>
    </div>
  );
}

export default HistoryPage;
