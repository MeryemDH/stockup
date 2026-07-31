/* -------------------------------------------------------------------------- */
/*                                 Query keys                                 */
/* -------------------------------------------------------------------------- */

export const queryKeys = {
  categories: {
    getCategories: {
      key: 'categories'
    },
    stats: {
      key: 'categories-stats'
    }
  },
  products: {
    getProducts: {
      key: 'products'
    },
    stats: {
      key: 'products-stats'
    }
  },
  internalUsers: {
    getInternalUsers: {
      key: 'internal-users'
    },
    getInternalUserById: {
      key: 'internal-user-by-id'
    },
    stats: {
      key: 'internal-users-stats'
    }
  },
  customers: {
    getCustomers: {
      key: 'customers'
    },
    getCustomerById: {
      key: 'customer-by-id'
    },
    getCustomerOrders: {
      key: 'customer-orders'
    },
    stats: {
      key: 'customers-stats'
    }
  },
  discounts: {
    getDiscounts: {
      key: 'discounts'
    },
    stats: {
      key: 'discounts-stats'
    }
  },
  orders: {
    getOrders: {
      key: 'orders'
    },
    getOrderById: {
      key: 'order-by-id'
    },
    stats: {
      key: 'orders-stats'
    }
  },
  dashboard: {
    recentActivity: {
      key: 'dashboard-recent-activity'
    },
    overviewKpis: {
      key: 'dashboard-overview-kpis'
    },
    categorySales: {
      key: 'dashboard-category-sales'
    },
    upcomingEvents: {
      key: 'dashboard-upcoming-events'
    },
    revenueChart: {
      key: 'dashboard-revenue-chart'
    },
    productKpis: {
      key: 'dashboard-product-kpis'
    },
    stockRotation: {
      key: 'dashboard-stock-rotation'
    },
    stockPanel: {
      key: 'dashboard-stock-panel'
    },
    popularProducts: {
      key: 'dashboard-popular-products'
    },
    topProducts: {
      key: 'dashboard-top-products'
    },
    deadStock: {
      key: 'dashboard-dead-stock'
    },
    orderKpis: {
      key: 'dashboard-order-kpis'
    },
    ordersByStatus: {
      key: 'dashboard-orders-by-status'
    },
    ordersTrend: {
      key: 'dashboard-orders-trend'
    },
    ordersByRegion: {
      key: 'dashboard-orders-by-region'
    },
    ordersRushHours: {
      key: 'dashboard-orders-rush-hours'
    },
    customerKpis: {
      key: 'dashboard-customer-kpis'
    },
    customerTrend: {
      key: 'dashboard-customer-trend'
    },
    topCustomers: {
      key: 'dashboard-top-customers'
    },
    inactiveCustomers: {
      key: 'dashboard-inactive-customers'
    },
    geoDistribution: {
      key: 'dashboard-geo-distribution'
    },
    promoKpis: {
      key: 'dashboard-promo-kpis'
    },
    promoStats: {
      key: 'dashboard-promo-stats'
    },
  },
  settings: {
    getSettings: {
      key: 'settings'
    }
  },
  notifications: {
    getNotifications: {
      key: 'notifications'
    },
    getUnreadCount: {
      key: 'notifications-unread-count'
    }
  },
  customNotifications: {
    getCustomNotifications: {
      key: 'custom-notifications'
    },
    stats: {
      key: 'custom-notifications-stats'
    }
  },
  homeBanners: {
    getHomeBanners: {
      key: 'home-banners'
    }
  },
  suggestedProducts: {
    getSuggestedProducts: {
      key: 'suggested-products'
    }
  },
  calendar: {
    getCalendarEvents: {
      key: 'calendar-events'
    }
  },
  reports: {
    getReports: { key: 'reports' },
    getGenerating: { key: 'reports-generating' },
  },
  analytics: {
    summary: { key: 'analytics-summary' },
    rushHours: { key: 'analytics-rush-hours' },
    conversionFunnel: { key: 'analytics-conversion-funnel' },
    deviceBreakdown: { key: 'analytics-device-breakdown' },
    topViewedProducts: { key: 'analytics-top-viewed-products' },
    topAddedToCartProducts: { key: 'analytics-top-added-to-cart-products' },
    topPurchasedProducts: { key: 'analytics-top-purchased-products' },
    viewedNotPurchasedProducts: {
      key: 'analytics-viewed-not-purchased-products'
    },
    topSearchTerms: { key: 'analytics-top-search-terms' },
    zeroResultSearches: { key: 'analytics-zero-result-searches' },
    activeUsersSessions: { key: 'analytics-active-users-sessions' },
    overview: { key: 'analytics-overview' },
    topCategories: { key: 'analytics-top-categories' },
    availableDates: { key: 'analytics-available-dates' }
  }
} as const;
