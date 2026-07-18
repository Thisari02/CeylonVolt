import { Bolt } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { navItems } from '../../constants/navigation';

function Sidebar() {
  return (
    <aside className="flex h-full w-full max-w-64 flex-col border-r border-slate-200 bg-white px-4 py-6">
      <div className="mb-8 flex items-center gap-3 px-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
          <Bolt size={20} />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900">CeylonVolt</p>
          <p className="text-xs text-slate-500">Energy Platform</p>
        </div>
      </div>

      <nav className="space-y-1">
        {navItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl bg-slate-900 p-4 text-white">
        <p className="text-sm font-semibold">Upgrade Plan</p>
        <p className="mt-1 text-xs text-slate-300">
          Unlock AI forecasts and advanced tariff simulations.
        </p>
        <button
          type="button"
          className="mt-3 w-full rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold hover:bg-white/25"
        >
          Go Premium
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
