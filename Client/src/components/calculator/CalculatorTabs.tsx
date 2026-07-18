import type { CalculatorMode } from '../../types/billing';

interface CalculatorTabsProps {
  currentMode: CalculatorMode;
  onChangeMode: (mode: CalculatorMode) => void;
}

function CalculatorTabs({ currentMode, onChangeMode }: CalculatorTabsProps) {
  const tabBaseClass =
    'rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';

  return (
    <div
      role="tablist"
      aria-label="Calculator mode"
      className="inline-flex gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1"
    >
      <button
        type="button"
        role="tab"
        aria-selected={currentMode === 'quick-estimate'}
        className={`${tabBaseClass} ${
          currentMode === 'quick-estimate'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-600 hover:bg-white/70'
        }`}
        onClick={() => onChangeMode('quick-estimate')}
      >
        Quick Estimate
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={currentMode === 'meter-reading'}
        className={`${tabBaseClass} ${
          currentMode === 'meter-reading'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-600 hover:bg-white/70'
        }`}
        onClick={() => onChangeMode('meter-reading')}
      >
        Meter Reading
      </button>
    </div>
  );
}

export default CalculatorTabs;
