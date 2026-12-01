/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { Link, useRouterState } from '@tanstack/react-router';
import { buildSideBarItems } from '../constants/side-bar-items';
import { useMemo } from 'react';

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */

export function MobileNav() {
  const { i18n } = useTranslation();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const allItems = buildSideBarItems(i18n.t, 0).flatMap((g) => g.items);
  const MOBILE_NAV_PATHS = useMemo(
    () => [
      '/dashboard',
      '/orders',
      '/products',
      '/categories',
      '/customers',
      '/reports',
    ],
    []
  );
  const items = MOBILE_NAV_PATHS.map(
    (path) => allItems.find((i) => i.path === path)!
  ).filter(Boolean);
  /* ******************************** RENDERING ******************************* */
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0A0D1A] border-t border-gray-800">
      <div className="flex items-center justify-around h-16 px-2">
        {items.map((item) => {
          const isActive =
            pathname === item.path || pathname.startsWith(item.path + '/');
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-colors hover:bg-gray-500 ${isActive ? 'text-amber-500' : 'text-white/45'}`}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-[10px] font-semibold">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
