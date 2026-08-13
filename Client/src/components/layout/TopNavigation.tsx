import { Bell, Search } from 'lucide-react';

function TopNavigation() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-4">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">Good evening, Kasun</h1>
        <p className="text-sm text-slate-500">Monitor usage and optimize your household bill.</p>
      </div>

      <div className="flex w-full items-center gap-2 sm:w-auto">
        <label className="flex min-w-64 flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500 sm:flex-none">
          <Search size={16} />
          <input
            type="search"
            placeholder="Search meter, bill, recommendation..."
            className="w-full bg-transparent text-sm text-slate-700 outline-none"
          />
        </label>

        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-amber-400" />
        </button>
      </div>
    </header>
  );
}

export default TopNavigation;
