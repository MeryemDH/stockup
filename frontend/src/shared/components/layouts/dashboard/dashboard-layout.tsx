import { useStore } from '@shared/store';
import { Outlet } from '@tanstack/react-router';
import { Sidebar } from './components/side-bar';
import { cn } from '@lib/utils';
import { TopBar } from './components/top-bar';
import { MobileNav } from './components/mobile-nav-bar';

/* -------------------------------------------------------------------------- */
/*                                   Layout                                   */
/* -------------------------------------------------------------------------- */

function DashboardLayout() {
  const sidebarCollapsed = useStore((s) => s.sidebarCollapsed);

  return (
    <div className="h-screen overflow-hidden bg-background flex">
      <Sidebar />
      <div
        className={cn(
          'flex flex-col flex-1 min-w-0 transition-all duration-200',
          sidebarCollapsed ? 'lg:ml-18' : 'lg:ml-65'
        )}
      >
        <TopBar />
        <main className="flex-1 min-h-0 overflow-auto p-4 lg:p-6 pb-20 lg:pb-6">
          <Outlet />
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
export default DashboardLayout;
