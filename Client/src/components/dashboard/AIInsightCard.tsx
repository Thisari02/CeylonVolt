import { Sparkles } from 'lucide-react';

function AIInsightCard() {
  return (
    <section className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-600 to-blue-500 p-6 text-white shadow-sm">
      <div className="flex items-center gap-2 text-blue-100">
        <Sparkles size={16} />
        <p className="text-xs font-semibold uppercase tracking-[0.18em]">AI Recommendation</p>
      </div>

      <h2 className="mt-3 text-xl font-semibold">Shift water heating to after 10:30 PM</h2>
      <p className="mt-2 text-sm text-blue-100">
        Based on your usage profile, this can save approximately LKR 780 this month.
      </p>

      <button
        type="button"
        className="mt-5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
      >
        Apply Suggestion
      </button>
    </section>
  );
}

export default AIInsightCard;
