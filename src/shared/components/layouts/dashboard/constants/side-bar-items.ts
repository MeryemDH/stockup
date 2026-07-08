/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */

import {
  BarChart2,
  Package,
  Percent,
  ShoppingCart,
  Tag,
  BellRing,
  Lightbulb,
  CalendarDays,
  Activity,
  Images
} from 'lucide-react';
import { UserRole } from '@shared/types/enum';
import { FileText, Shield, Users } from 'lucide-react';
import React from 'react';
/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type NavItem = {
  label: string;
  path: string;
  icon: React.ElementType;
  roles?: UserRole[];
  badge?: number;
};

type NavGroup = {
  title: string;
  items: NavItem[];
};
/* -------------------------------------------------------------------------- */
/*                                   constants                                */
/* -------------------------------------------------------------------------- */

/**
 * Builds the navigation items for the dashboard sidebar.
 *
 * @param {Function} t - A translate function.
 * @param {number} pendingOrders - The number of pending orders.
 * @return {NavGroup[]} - The navigation items.
 */
const buildSideBarItems = (
  t: (k: string) => string,
  pendingOrders: number
): NavGroup[] => [
  {
    title: t('nav.overview'),
    items: [
      { label: t('nav.dashboard'), path: '/dashboard', icon: BarChart2 },
      {
        label: t('nav.tracking'),
        path: '/tracking-analytics',
        icon: Activity,
        roles: [UserRole.ADMIN]
      }
    ]
  },
  {
    title: t('nav.commerce'),
    items: [
      { label: t('nav.products'), path: '/products', icon: Package },
      { label: t('nav.categories'), path: '/categories', icon: Tag },
      {
        label: t('nav.promos'),
        path: '/discounts',
        icon: Percent,
        roles: [UserRole.ADMIN, UserRole.SUPPORT]
      },

      {
        label: t('nav.orders'),
        path: '/orders',
        icon: ShoppingCart,
        badge: pendingOrders > 0 ? pendingOrders : undefined
      },
      {
        label: t('nav.suggestedProducts'),
        path: '/suggested-products',
        icon: Lightbulb,
        roles: [UserRole.ADMIN, UserRole.SUPPORT]
      },
      { label: t('nav.calendar'), path: '/calendar', icon: CalendarDays }
    ]
  },
  {
    title: t('nav.users'),
    items: [
      { label: t('nav.customers'), path: '/customers', icon: Users },
      {
        label: t('nav.internalUsers'),
        path: '/internal-users',
        icon: Shield,
        roles: [UserRole.ADMIN]
      }
    ]
  },
  {
    title: t('nav.marketing'),
    items: [
      {
        label: t('nav.customNotifications'),
        path: '/custom-notifications',
        icon: BellRing,
        roles: [UserRole.ADMIN]
      },
      {
        label: t('nav.homeBanners'),
        path: '/home-banners',
        icon: Images,
        roles: [UserRole.ADMIN, UserRole.SUPPORT]
      }
    ]
  },
  {
    title: t('nav.analytics'),
    items: [{ label: t('nav.reports'), path: '/reports', icon: FileText }]
  }
];

/**
 * Check if a user can access a given NavItem.
 * @param {NavItem} item The NavItem to check.
 * @param {UserRole} [userRole] The user role to check against.
 * @returns {boolean} Whether the user can access the item.
 */
const canAccess = (item: NavItem, userRole?: UserRole): boolean =>
  !item.roles?.length || (userRole != null && item.roles.includes(userRole));

export { buildSideBarItems, canAccess };
