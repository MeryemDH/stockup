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
    }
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
