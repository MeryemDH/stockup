/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Prisma } from '@prisma/client';

/* ************************************************************************ */
/*                                Selects                                   */
/* ************************************************************************ */
export const SUGGESTED_PRODUCT_DASHBOARD_SELECT = {
  id: true,
  brand: true,
  description: true,
  isRead: true,
  readAt: true,
  isDone: true,
  doneAt: true,
  createdAt: true,
  updatedAt: true,
  user: {
    select: {
      id: true,
      username: true,
      profile: {
        select: {
          shopName: true,
          phoneNumber: true,
        },
      },
    },
  },
} satisfies Prisma.SuggestedProductSelect;

export type SuggestedProductDashboardPayload =
  Prisma.SuggestedProductGetPayload<{
    select: typeof SUGGESTED_PRODUCT_DASHBOARD_SELECT;
  }>;

export const SUGGESTED_PRODUCT_MOBILE_SELECT = {
  id: true,
  brand: true,
  description: true,
  isRead: true,
  isDone: true,
  createdAt: true,
} satisfies Prisma.SuggestedProductSelect;
