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
  }
} as const;
