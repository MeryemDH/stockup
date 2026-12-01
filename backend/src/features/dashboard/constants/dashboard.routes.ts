/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { HttpStatus } from '@nestjs/common';
import { SUCCESS_MESSAGES } from 'src/utils/constants';

/* ************************************************************************** */
/*                                Constants                                 */
/* ************************************************************************** */

export const DASHBOARD_ROUTE = {
  BASE: 'dashboard',

  /********************RECENT_ACTIVITY*********************/
  RECENT_ACTIVITY: {
    path: 'recent-activity',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.recentActivity,
    description: SUCCESS_MESSAGES.dashboard.recentActivity,
    errors: [],
  },

  /********************USER_ACTIVITY*********************/
  USER_ACTIVITY: {
    path: 'user-activity/:userId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.userActivity,
    description: SUCCESS_MESSAGES.dashboard.userActivity,
    errors: [],
  },

  /********************STOCK_ALERTS*********************/
  STOCK_ALERTS: {
    path: 'stock-alerts',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.stockAlerts,
    description: SUCCESS_MESSAGES.dashboard.stockAlerts,
    errors: [],
  },

  /********************CATEGORY_SALES*********************/
  CATEGORY_SALES: {
    path: 'overview/category-sales',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.categorySales,
    description: SUCCESS_MESSAGES.dashboard.categorySales,
    errors: [],
  },

  /********************OVERVIEW_KPI*********************/
  OVERVIEW_KPI: {
    path: 'overview/kpis',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.overviewKpis,
    description: SUCCESS_MESSAGES.dashboard.overviewKpis,
    errors: [],
  },

  /********************PRODUCT_KPIS*********************/
  PRODUCT_KPIS: {
    path: 'products/kpis',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.productKpis,
    description: SUCCESS_MESSAGES.dashboard.productKpis,
    errors: [],
  },

  /********************STOCK_ROTATION*********************/
  STOCK_ROTATION: {
    path: 'products/stock-rotation',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.stockRotation,
    description: SUCCESS_MESSAGES.dashboard.stockRotation,
    errors: [],
  },

  /********************STOCK_PANEL*********************/
  STOCK_PANEL: {
    path: 'products/stock-panel',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.stockPanel,
    description: SUCCESS_MESSAGES.dashboard.stockPanel,
    errors: [],
  },

  /********************REVENUE_CHART*********************/
  REVENUE_CHART: {
    path: 'overview/revenue-chart',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.revenueChart,
    description: SUCCESS_MESSAGES.dashboard.revenueChart,
    errors: [],
  },

  /********************POPULAR_PRODUCTS*********************/
  POPULAR_PRODUCTS: {
    path: 'products/popular',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.popularProducts,
    description: SUCCESS_MESSAGES.dashboard.popularProducts,
    errors: [],
  },

  /********************DEAD_STOCK*********************/
  DEAD_STOCK: {
    path: 'products/dead-stock',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.deadStock,
    description: SUCCESS_MESSAGES.dashboard.deadStock,
    errors: [],
  },

  /********************TOP_PRODUCTS*********************/
  TOP_PRODUCTS: {
    path: 'products/top',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.topProducts,
    description: SUCCESS_MESSAGES.dashboard.topProducts,
    errors: [],
  },

  /********************ORDERS_TREND*********************/
  ORDERS_TREND: {
    path: 'orders/trend',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.ordersTrend,
    description: SUCCESS_MESSAGES.dashboard.ordersTrend,
    errors: [],
  },

  /********************ORDERS_BY_STATUS*********************/
  ORDERS_BY_STATUS: {
    path: 'orders/by-status',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.ordersByStatus,
    description: SUCCESS_MESSAGES.dashboard.ordersByStatus,
    errors: [],
  },

  /********************ORDER_KPIS*********************/
  ORDER_KPIS: {
    path: 'orders/kpis',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.orderKpis,
    description: SUCCESS_MESSAGES.dashboard.orderKpis,
    errors: [],
  },

  /********************ORDERS_BY_REGION*********************/
  ORDERS_BY_REGION: {
    path: 'orders/by-region',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.ordersByRegion,
    description: SUCCESS_MESSAGES.dashboard.ordersByRegion,
    errors: [],
  },

  /********************CUSTOMER_KPIS*********************/
  CUSTOMER_KPIS: {
    path: 'customers/kpis',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.customerKpis,
    description: SUCCESS_MESSAGES.dashboard.customerKpis,
    errors: [],
  },

  /********************ORDERS_RUSH_HOURS*********************/
  ORDERS_RUSH_HOURS: {
    path: 'orders/rush-hours',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.ordersRushHours,
    description: SUCCESS_MESSAGES.dashboard.ordersRushHours,
    errors: [],
  },

  /********************PROMO_STATS*********************/
  PROMO_STATS: {
    path: 'promos/stats',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.promoStats,
    description: SUCCESS_MESSAGES.dashboard.promoStats,
    errors: [],
  },

  /********************PROMO_KPIS*********************/
  PROMO_KPIS: {
    path: 'promos/kpis',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.promoKpis,
    description: SUCCESS_MESSAGES.dashboard.promoKpis,
    errors: [],
  },

  /********************GEO_DISTRIBUTION*********************/
  GEO_DISTRIBUTION: {
    path: 'customers/geo-distribution',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.geoDistribution,
    description: SUCCESS_MESSAGES.dashboard.geoDistribution,
    errors: [],
  },

  /********************INACTIVE_CUSTOMERS*********************/
  INACTIVE_CUSTOMERS: {
    path: 'customers/inactive',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.inactiveCustomers,
    description: SUCCESS_MESSAGES.dashboard.inactiveCustomers,
    errors: [],
  },

  /********************TOP_CUSTOMERS*********************/
  TOP_CUSTOMERS_BY_SPENDING: {
    path: 'customers/top',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.topCustomers,
    description: SUCCESS_MESSAGES.dashboard.topCustomers,
    errors: [],
  },

  /********************CUSTOMER_TREND*********************/
  CUSTOMER_TREND: {
    path: 'customers/trend',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.customerTrend,
    description: SUCCESS_MESSAGES.dashboard.customerTrend,
    errors: [],
  },

  /********************UPCOMING_EVENTS*********************/
  UPCOMING_EVENTS: {
    path: 'overview/upcoming-events',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.upcomingEvents,
    description: SUCCESS_MESSAGES.dashboard.upcomingEvents,
    errors: [],
  },
};
