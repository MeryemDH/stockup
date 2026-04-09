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
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div
        className={cn(
          'transition-all duration-200',
          sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[260px]'
        )}
      >
        <TopBar />
        <main className="p-4 lg:p-6 pb-20 lg:pb-6">
          <Outlet />
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
export default DashboardLayout;
