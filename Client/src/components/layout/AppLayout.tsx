import { Outlet } from 'react-router-dom';
import AppFooter from './AppFooter';
import MobileNav from './MobileNav';
import Sidebar from './Sidebar';
import TopNavigation from './TopNavigation';

function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <div className="hidden xl:block">
          <Sidebar />
        </div>

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <TopNavigation />
          <MobileNav />
          <main className="flex-1 p-4 sm:p-6">
            <Outlet />
          </main>
          <AppFooter />
        </div>
      </div>
    </div>
  );
}

export default AppLayout;
