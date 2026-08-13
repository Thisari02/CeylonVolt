import { ArrowRight } from 'lucide-react';
import { quickActions } from '../../constants/navigation';

function QuickActionsCard() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Quick Actions</h2>
      <p className="mt-1 text-sm text-slate-500">Run frequent tasks in one click.</p>

      <div className="mt-5 space-y-3">
        {quickActions.map(({ title, description, icon: Icon }) => (
          <button
            key={title}
            type="button"
            className="group flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left hover:border-blue-200 hover:bg-blue-50"
          >
            <span className="flex items-start gap-3">
              <span className="mt-0.5 rounded-lg bg-slate-100 p-2 text-slate-600 group-hover:bg-white">
                <Icon size={16} />
              </span>
              <span>
                <span className="block text-sm font-medium text-slate-800">{title}</span>
                <span className="block text-xs text-slate-500">{description}</span>
              </span>
            </span>
            <ArrowRight size={16} className="text-slate-400 group-hover:text-blue-600" />
          </button>
        ))}
      </div>
    </section>
  );
}

export default QuickActionsCard;
