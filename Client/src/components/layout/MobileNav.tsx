import { NavLink } from 'react-router-dom';
import { navItems } from '../../constants/navigation';

function MobileNav() {
  return (
    <nav className="scrollbar-none flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-3 xl:hidden">
      {navItems.map(({ label, path, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            `inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-medium ${
              isActive ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-600'
            }`
          }
        >
          <Icon size={14} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export default MobileNav;
