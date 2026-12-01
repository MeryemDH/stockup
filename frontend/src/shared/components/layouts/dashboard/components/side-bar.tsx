/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from '@tanstack/react-router';
import { Button } from '@shared/components/ui/button';
import { cn } from '@lib/utils';
import { useStore } from '@shared/store';
import LogoutButton from '@shared/components/ui/logout-button';
import { useSession } from '@shared/hooks/use-session';
import { buildSideBarItems, canAccess } from '../constants/side-bar-items';
import { ChevronLeft } from 'lucide-react';
import { useGetOrders } from '@features/orders/api/get-orders';
import { OrderStatus } from '@shared/types/enum';
import stockUpLogo from '@assets/images/logoprincipal2.png';
import  stockUpLogoIcon from '@assets/images/logo-icon-principal.png';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */


export function Sidebar() {
  const { i18n } = useTranslation();
  const sidebarCollapsed = useStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useStore((s) => s.toggleSidebar);
  const { user } = useSession();

  /* ******************************** HOOKS ******************************* */
  const { data: pendingData } = useGetOrders({
    queryParamsInput: { status: OrderStatus.PENDING, limit: 1 }
  });
  const pendingCount = pendingData?.data.pageInfo.totalCount ?? 0;
  
  const groups = buildSideBarItems(i18n.t, pendingCount);
  /* ******************************** RENDERING ******************************* */

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 72 : 240 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="hidden lg:flex flex-col h-screen fixed left-0 top-0 z-30 overflow-hidden border-r border-white/6 bg-[#0A0D1A] rounded-r-2xl shadow-[4px_0_24px_rgba(0,0,0,0.4),4px_0_32px_rgba(240,140,0,0.08)]"
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-white/6">
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex items-center justify-center"
            >
              <img
                src={stockUpLogo}
                alt="Stock Up"
                className="h-20 w-35 object-contain ml-4"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {sidebarCollapsed && (
          <img
            src={stockUpLogoIcon}
            alt="Stock Up"
            className="h-10 w-10 object-contain mx-auto mt-2"
          />
        )}

        <Button
          size="icon"
          onClick={toggleSidebar}
          className="h-8 w-8 shrink-0 hover:text-white! text-[rgba(255,255,255,0.45)]"
        >
          <ChevronLeft
            className={cn(
              'h-4 w-4 transition-transform',
              sidebarCollapsed && 'rotate-180',
              sidebarCollapsed && 'mr-4 mt-4'
            )}
          />
        </Button>
      </div>

      {/* Nav Groups */}
      <nav className="sidebar-nav flex-1 overflow-y-auto py-4 px-3 space-y-5">
        {groups.map((group) => (
          <div key={group.title}>
            {!sidebarCollapsed && (
              <p className="text-[10px] font-semibold uppercase tracking-[1px] px-3 mb-1.5 text-[rgba(255,255,255,0.25)]">
                {group.title}
              </p>
            )}

            <div className="space-y-0.5">
              {group.items
                .filter((item) => canAccess(item, user?.role))
                .map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[13px] font-semibold transition-all',
                      sidebarCollapsed && 'justify-center px-0',
                      'text-white/45 hover:text-white hover:bg-[rgba(255,255,255,0.06)]'
                    )}
                    activeProps={{
                      className:
                        'bg-[rgba(240,140,0,0.15)] !text-[#F08C00] nav-link-active border-l-2 border-[#F08C00] hover:!bg-[rgba(240,140,0,0.15)] hover:!text-[#F08C00]'
                    }}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    {!sidebarCollapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {item.badge != null && (
                          <span className="text-[11px] rounded-full px-2 py-0.5 font-bold bg-[rgba(255,255,255,0.12)] hover:text-white">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom : logout */}
      <div className="p-3 space-y-2  border-t border-white/6  ">
        <LogoutButton collapsed={sidebarCollapsed} />
      </div>
    </motion.aside>
  );
}
