/* -------------------------------------------------------------------------- */
/*                                 Query keys                                 */
/* -------------------------------------------------------------------------- */

export const queryKeys = {
  categories: {
    getCategories: {
      key: 'categories'
    }
  },
  products: {
    getProducts: {
      key: 'products'
    }
  },
  internalUsers: {
    getInternalUsers: {
      key: 'internal-users'
    },
    getInternalUserById: {
      key: 'internal-user-by-id'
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
    }
  },
  discounts: {
    getDiscounts: {
      key: 'discounts'
    }
  },
  orders: {
    getOrders: {
      key: 'orders'
    },
    getOrderById: {
      key: 'order-by-id'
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
  }
} as const;
