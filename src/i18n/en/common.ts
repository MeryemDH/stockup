/* -------------------------------------------------------------------------- */
/*                             TRANSLATIONS_EN                                */
/* -------------------------------------------------------------------------- */
export const TRANSLATIONS_EN = {
  global: {
    google: 'Google',
    resetSort: 'Reset sort',
    showHideColumns: 'Show / Hide columns',
    openWebsiteLink: 'Open website link',
    copyUrlWebsite: 'Copy url website',
    noAssetsForEvent: 'No assets for this event',
    assets: 'Assets'
  },
  errors: {
    errorTitle: 'Error',
    successTitle: 'Success',
    genericError: 'An error occurred',
    backHome: 'Back to dashboard',
    somethingWentWrong: 'Something went wrong. Please try again later.',
    refresh: 'Refresh',
    loading: 'Loading',
    loadingDescription: 'Please wait while we load the content.',
    nest: {
      notFound: 'Route not found',
      pageNotFound: 'Page not found',
      unauthorized: 'Unauthorized',
      accessDenied: 'Access denied permissions required',
      validation: 'Validation error',
      unexpectedError: 'An unexpected error occurred. Please try again later'
    },
    auth: {
      deleteAccountTokenIsNotExpired:
        "Delete account token hasn't expired yet, try again when it has expired",
      invalidDeleteAccountToken: 'Invalid delete account token',
      deleteAccountTokenIsExpired:
        'Delete account token has expired, a new token has been generated and sent to your email.',
      wrongCredentials: 'Wrong credentials',
      authRequired: 'Authorization is required',
      authWrongFormat: 'Authorization must be of format Bearer <token>',
      emailIsAlreadyUsed: 'Email is already used',
      missingRefreshToken: 'Missing refresh token',
      invalidRefreshToken: 'Invalid refresh token',
      accessDenied: 'Access denied permissions required',
      emailIsAlreadyVerified: 'Email is already verified',
      pinCodeResendLimit:
        'Please wait 1 minute before requesting a new PIN code',
      pinCodeIsExpired:
        'PIN code validation period is expired, a new PIN code has been generated and sent to your email',
      invalidPinCode: 'Invalid PIN code',
      emailIsNotVerified: 'Email is not verified',
      resetPasswordTokenIsNotExpired:
        "Reset password token hasn't expired yet, try again when it has expired",
      invalidResetPasswordToken: 'Invalid reset password token',
      resetPasswordTokenIsExpired:
        'Reset password token has expired, a new token has been generated and sent to your email.',
      samePassword: 'New password must be different from old password',
      signOut: 'Sign out',
      invalidCredentials: 'Invalid credentials',
      invalidResetCredentials: 'Invalid reset credentials',
      accountInactive: 'Account is inactive',
      invalidCurrentPassword: 'Current password is incorrect',
      invalidTokenPayload: 'Invalid token payload',
      accessTokenExpired: 'Access token has expired',
      jwtAccessSecretMissing:
        'Missing required environment variable: JWT_ACCESS_SECRET',
      jwtRefreshSecretMissing:
        'Missing required environment variable: JWT_REFRESH_SECRET'
    },
    user: {
      userNotFound: 'User not found',
      // MISSING: Added missing user errors
      updateFailed: 'User update failed'
    },

    userProfile: {
      notFound: 'User profile not found'
    },

    product: {
      productAlreadyExists: 'A product with this name already exists',
      productNotFound: 'Product not found',
      productIdsNotFound: 'Some product IDs do not exist'
    },

    category: {
      categoryNotFound: 'Category not found',
      categoryNameAlreadyUsed: 'Category name is already used',
      categoryIdsNotFound: 'Some category IDs do not exist',
      categoryHasProducts: 'Cannot delete category with associated products',
      categoryHasProductsdesactivated:
        'Cannot deactivate category with associated products'
    },
    internalUser: {
      notFound: 'Internal user not found',
      alreadyExists: 'A user already exists with this email or username',
      idsNotFound: 'One or more user IDs were not found',
      invalidRole: 'Invalid user role provided',
      invalidStatus: 'Invalid account status provided',
      adminModificationForbidden: 'Cannot modify or delete an ADMIN user'
    },
    discount: {
      invalidPercentage: 'Percentage must be between 0 and 100',
      invalidAmount: 'The discount amount must be positive',
      invalidDates: 'Start date must be before end date',
      productsNotFound: 'One or more products not found',
      productsConflict:
        'These products already have an active or scheduled discount',
      notFound: 'Discount not found',
      alreadyExists: 'A discount with this name already exists',
      productsOutOfStock: 'One or more products are out of stock',
      invalidStartDate: 'Start date must be today or in the future',
      discountExceedsPrice: 'The discount amount exceeds the product price',
      productsConflictDetails:
        'One or more products are already assigned to an overlapping discount',
      invalidEndDate: 'End date must be today or in the future'
    }
  },
  auth: {
    signIn: {
      validation: {
        password: {
          valid:
            'Password must be at least 8 characters long, include at least one uppercase letter, one special character, and one number',
          required: 'Password field is required'
        },
        email: {
          valid: 'invalid email',
          required: 'Email field is required'
        }
      },
      form: {
        welcome: 'Welcome',
        welcomeSub: 'Sign in to your StockUp dashboard',
        email: 'Email address',
        emailPlaceholder: 'admin@stockup.fr',
        password: 'Password',
        passwordPlaceholder: '••••••••',
        signin: 'Sign in',
        signing: 'Signing in…',
        forgotPassword: 'Forgot password?'
      },
      toast: {
        successTitle: 'Signed in successfully',
        successDesc: 'Welcome to StockUp! Redirecting…'
      }
    },
    forgotPassword: {
      forgotPasswordTitle: 'Forgot your password?',
      forgotPasswordSubtitle: 'Enter your email to receive a reset link.',
      sendLink: 'Send reset link',
      sending: 'Sending...'
    },
    resetPassword: {
      resetPasswordTitle: 'Reset password',
      resetPasswordSubtitle: 'Choose a secure password.',
      newPassword: 'New password',
      placeholder: '••••••••',
      resetButton: 'Reset password',
      resetting: 'Resetting...',
      resetSuccessDesc: 'Your password has been successfully changed.'
    },
    emailSent: 'Email sent!',
    emailSentDesc: 'A link has been sent to',
    checkSpam: 'Check your inbox and spam.',
    resendEmail: 'Resend email',
    resendIn: 'Resend in {{count}}s',
    backToLogin: '← Back to login',
    redirectIn: 'Redirecting in {{count}}s',
    goToLogin: 'Log in',
    invalidToken: 'Invalid or expired link',
    invalidTokenDesc: 'This link is no longer valid. Request a new one.',
    requestNewLink: 'Request a new link',
    passwordStrength: {
      minLength: '8+ characters',
      uppercase: 'Uppercase',
      number: 'Number',
      special: 'Special char'
    }
  },
  nav: {
    overview: 'Overview',
    dashboard: 'Dashboard',
    commerce: 'Commerce',
    orders: 'Orders',
    products: 'Products',
    categories: 'Categories',
    users: 'Users',
    customers: 'Customers',
    internalUsers: 'Internal Users',
    analytics: 'Analytics',
    reports: 'Reports',
    logout: 'Log out',
    calendar: 'Calendar',
    promos: 'Discounts'
  },
  common: {
    search: 'Search…',
    create: 'Create',
    edit: 'Edit',
    delete: 'Delete',
    cancel: 'Cancel',
    close: 'Close',
    save: 'Save',
    desactiver: 'Inactivate',
    'deactivate-account': 'Deactivate account',
    'deactivate-confirm': ' will be deactivated. Continue?',
    confirm: 'Confirm',
    actions: 'Actions',
    status: 'Status',
    active: 'Active',
    inactive: 'Inactive',
    verified: 'Verified',
    unverified: 'Unverified',
    blocked: 'Blocked',
    loading: 'Loading…',
    noResults: 'No results found',
    export: 'Export CSV',
    showing: 'Showing',
    of: 'of',
    results: 'results',
    previous: 'Previous',
    next: 'Next',
    deleteBlocked: 'Cannot delete: {{count}} {{label}}.',
    back: 'Back',
    deselect: 'Deselect',
    deleteSelected: 'Delete selected',
    selected: 'selected item(s)',
    statusTitle: 'Status',
    statusHint: 'Enable this option to make it visible and usable',
    popularTitle: 'Popular',
    legalStatus: 'Legal status'
  },
  logout: {
    title: 'Logout',
    confirm: 'Are you sure you want to log out?',
    button: 'Log out',
    goodbye: 'See you soon!'
  },
  theme: {
    light: 'Light',
    dark: 'Dark',
    toggle: 'Toggle theme'
  },
  categories: {
    title: 'Categories',
    name: 'Name',
    description: 'Description',
    productCount: 'Products',
    products: 'product(s)',
    createCategory: 'New Category',
    editCategory: 'Edit Category',
    cannotDelete: 'Cannot delete category with linked products',
    linkedProducts: 'Linked products',
    noLinkedProducts: 'No products in this category',
    noDescription: 'No description',
    noResults: 'No results',
    noResultsDesc: 'Try adjusting your filters',
    noCategories: 'No data available yet',
    noCategoriesDesc: 'Create your first category',
    clickToActivate: 'Click to activate',
    clickToDeactivate: 'Click to deactivate',
    deleteDescription: 'The category {name} will be permanently deleted.',
    popular: 'Popular category',
    popularHint: 'Highlight this category on the homepage'
  },
  pagination: {
    show: 'Show',
    results: 'results',
    of: 'of',
    perPage: 'per page'
  },
  filters: {
    search: 'Search...',
    reset: 'Reset filters',
    active: 'Active',
    inactive: 'Inactive',
    allStatuses: 'All statuses',
    allCategories: 'All categories',
    popular: 'Popular',
    notPopular: 'Not popular',
    stockStatus: {
      all: 'All stock',
      inStock: 'In stock',
      lowStock: 'Low stock',
      outOfStock: 'Out of stock'
    }
  },
  forms: {
    save: 'Save',
    cancel: 'Cancel',
    create: 'Create',
    delete: 'Delete',
    edit: 'Edit',
    confirm: 'Confirm',
    validation: {
      required: 'This field is required',
      maxChars: 'Must not exceed {{max}} characters',
      mustBeNumber: 'Must be a number',
      mustBeGreaterThan: 'Must be greater than {{value}}'
    },
    unsavedTitle: 'Unsaved Changes',
    unsavedBody: 'Are you sure you want to close? You have unsaved changes.',
    stayButton: 'Stay',
    discardButton: 'Discard changes',
    deleteConfirmTitle: 'Confirm Deletion',
    irreversible: 'This action cannot be undone.',
    success: {
      created: 'Created successfully',
      updated: 'Updated successfully',
      deleted: 'Deleted successfully'
    }
  },
  languages: {
    fr: 'French',
    en: 'English',
    ar: 'Arabic',
    fillCount: '{{n}} / 3 languages',
    atLeastOne: 'Fill at least FR or EN'
  },
  editor: {
    bold: 'Bold',
    italic: 'Italic',
    underline: 'Underline',
    h2: 'Heading 2',
    h3: 'Heading 3',
    bulletList: 'Bullet list',
    orderedList: 'Ordered list',
    blockquote: 'Blockquote',
    undo: 'Undo',
    redo: 'Redo'
  },
  products: {
    title: 'Products',
    name: 'Name',
    category: 'Category',
    price: 'Price',
    stock: 'Stock',
    image: 'Image',
    description: 'Description',
    createProduct: 'New Product',
    editProduct: 'Edit Product',
    deleteDescription: 'The product {name} will be permanently deleted.',
    deleteSelectedDescription: 'Selected products will be permanently deleted.',
    stockWarning: 'Warning: this product still has {{count}} in stock.',
    inStock: 'In Stock',
    lowStock: 'Low Stock',
    outOfStock: 'Out of Stock',
    stockStatusHint: 'Manually sets the status displayed to customers.',
    details: 'Product details',
    active: 'Active product',
    inactive: 'Inactive product',
    info: 'Product information',
    thresholds: {
      section: 'Thresholds & limits',
      stockStatus: 'Stock status',
      stockPreviewHint: 'Preview of the badge shown in the store.',
      lowStockThreshold: 'Low stock threshold',
      lowStockHint:
        'An alert will be triggered when stock reaches this threshold.',
      lowStockWarning:
        'Warning: current stock ({{stock}}) is at or below the threshold ({{threshold}}).',
      maxQty: 'Max quantity per order',
      maxQtyHint: 'Leave empty to allow unlimited quantity per order.',
      unitLabel: 'units'
    },
    steps: {
      info: 'Informations',
      config: 'Media & Thresholds'
    }
  },
  images: {
    dropZone: 'Drop your images here',
    choose: 'Choose images',
    formats: 'PNG, JPG, WEBP',
    max: 'Max {{n}} images',
    added: 'image(s) added',
    limitWarning: 'Only {{n}} image(s) added. Maximum {{max}}.',
    principal: 'Main',
    dragToReorder: 'Drag to reorder'
  },
  profile: {
    title: 'My Profile',
    username: 'Username',
    usernamePlaceholder: 'Your username',
    email: 'Email',
    emailPlaceholder: 'Your email address',
    personalInfo: 'Personal Information',
    security: 'Security',
    preferences: 'Preferences',
    changePassword: 'Change Password',
    currentPassword: 'Current Password',
    newPassword: 'New Password',
    usernameMinLength: 'Username must be at least 3 characters',
    confirmPassword: 'Confirm Password',
    confirmPasswordRequired: 'Confirm password field is required',
    passwordMismatch: 'New password and confirm password do not match',
    passwordUpdated: 'Password updated successfully',
    usernameRequired: 'Username field is required',
    memberSince: 'Member since',
    lastUpdated: 'Last updated',
    language: 'Language',
    activity: {
      empty: {
        title: 'No activity yet',
        sub: 'Your recent activity will appear here.'
      }
    }
  },
  password: {
    generate: 'Generate',
    generateTooltip: 'Generates a secure 12-character password',
    generated: 'Password generated',
    generatedDesc: 'Remember to copy it before closing.',
    copy: 'Copy password',
    copied: 'Copied!',
    copiedDesc: 'Password copied to clipboard.',
    placeholder: 'Minimum 8 characters...',
    confirmPlaceholder: 'Repeat the password...'
  },
  users: {
    title: 'Internal Users',
    username: 'Name',
    email: 'Email',
    role: 'Role',
    createdAt: 'Created',
    selected: 'user(s) selected',
    deselect: 'Deselect',
    deleteSelected: 'Delete selected',
    verified: 'Verification',
    deleteSelectedDescription: 'Selected users will be permanently deleted.',
    createUser: 'New User',
    clickToView: 'Click to view profile',
    profileInfo: 'Profile information',
    deleteDescription: 'The user {name} will be permanently deleted.',
    roleOptions: {
      admin: 'Admin',
      support: 'Support',
      supportDescription: 'Limited access to features',
      adminDescription: 'Full access to all features'
    },
    profile: {
      title: 'Internal User profile',
      accountInfo: 'Account information',
      recentActivity: 'Recent activity',
      activitySoon: 'Activity history coming soon'
    }
  },
  customers: {
    title: 'Customers',
    customer: 'CLIENT',
    name: 'Name',
    email: 'Email',
    username: 'Username',
    phone: 'Phone',
    location: 'Location',
    city: 'City',
    address: 'Address',
    postalCode: 'Postal code',
    shopName: 'Shop name',
    shop: 'Shop',
    account: 'Account',
    mapsUrl: 'Google Maps URL',
    openMap: 'View on map',
    openInMaps: 'Open in Maps',
    verified: 'Verified',
    unverified: 'Not verified',
    verifiedFilter: 'Verification',
    accountVerified: 'Account verified',
    accountUnverified: 'Account not verified',
    verificationDesc: 'Account verification status',
    role: 'Role',
    status: 'Status',
    activeStatus: 'Active account',
    activeDesc: 'Customer can access the app',
    inactiveDesc: 'Customer is blocked',
    ordersCount: 'Orders',
    orders: 'Orders',
    noOrders: 'No orders yet',
    block: 'Block',
    unblock: 'Unblock',
    profile: 'Customer profile',
    orderHistory: 'Order history',
    memberSince: 'Member since',
    updatedAt: 'Updated on',
    createdAt: 'Created on',
    viewProfile: 'View profile',
    updated: 'Customer updated',
    searchPlaceholder: 'Username, phone, shop...',
    noMapUrl: 'No location available',
    legalStatus: 'Legal verification status',
    legalDocuments: 'Legal documents',
    legalDocument: 'Legal document',
    cinImage: 'National ID (CIN)',
    notSubmitted: 'Not submitted',
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
    noDocuments: 'No documents yet',
    tabInfos: 'Profile informations',
    tabDocs: 'Legal documents'
  },
  orders: {
    title: 'Orders',
    id: 'Order ID',
    customer: 'Customer',
    date: 'Date',
    total: 'Total',
    status: 'Status',
    payment: 'Payment',
    items: 'Items',
    shippingAddress: 'Shipping Address',
    updateStatus: 'Update Status',
    lifecycle: 'Order Lifecycle',
    pending: 'Pending',
    confirmed: 'Confirmed',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    refunded: 'Refunded',
    orderNumber: 'Order Number',
    searchPlaceholder: 'Order number, customer...',
    allStatuses: 'All statuses',
    view: 'View order',
    currentStatus: 'Current status',
    newStatus: 'New status',
    current: 'current',
    statusUpdated: 'Order status updated',
    internalNote: 'Internal note',
    notePlaceholder: 'e.g. Shipped via DHL, tracking: XXXX...',
    desc: {
      pending: 'Order received, awaiting processing',
      confirmed: 'Order validated and being prepared',
      shipped: 'Order handed to carrier',
      delivered: 'Order delivered to customer',
      cancelled: 'Order cancelled',
      refunded: 'Refund processed'
    },
    qty: 'Qty',
    subtotal: 'Subtotal',
    discount: 'Discount',
    viewOnMaps: 'View on Maps',
    dates: 'Dates',
    createdAt: 'Created at',
    updatedAt: 'Updated at',
    customerInfo: 'Customer',
    shippingInfo: 'Shipping',
    noAddress: 'No address provided',
    noMapsUrl: 'No location available',
    thresholds: {
      setting: 'Set Thresholds',
      title: 'Global Min price per order threshold',
      subtitle: 'Applied when product has no specific threshold set.',
      defaultMinPrice: 'Minimum order price (default)',
      minOrderAmount: 'Minimum order amount',
      hint: 'Leave empty to disable the minimum order amount.',
      saveButton: 'Save thresholds',
      saved: 'Thresholds saved'
    }
  },
  orderErrors: {
    maxQtyExceeded: 'Max allowed quantity: {{max}} units',
    minPriceNotReached: 'Minimum required amount: {{min}}',
    thresholdsBlocking: 'One or more thresholds are not met.'
  },
  kpi: {
    total: 'Total',
    active: 'Active',
    inStock: 'In Stock',
    lowStock: 'Low Stock',
    outOfStock: 'Out of Stock',
    verified: 'Verified',
    pendingLegal: 'Pending Review',
    admins: 'Admins',
    support: 'Support Agents',
    scheduled: 'Scheduled',
    expired: 'Expired',
    popular: 'Popular',
    withProducts: 'With Products'
  },
  promos: {
    title: 'Discounts',
    new: 'New discount',
    name: 'Discount name',
    edit: 'Edit discount',
    description: 'Description',
    discount: 'Discount',
    discountType: 'Discount type',
    percentage: 'Percentage',
    fixed: 'Fixed amount',
    discountValue: 'Value',
    period: 'Period',
    startDate: 'Start date',
    endDate: 'End date',
    duration: 'Duration',
    days: 'days',
    products: 'Products',
    applicableProducts: 'Applicable products',
    allProductsOption: 'All active products',
    allProductsWarning: 'Applies to all active products in the catalog.',
    allProductsDesc: 'This discount applies to all active products.',
    productsCount: 'product(s)',
    productsSelected: 'product(s) selected',
    allProducts: 'All products',
    activeStatus: 'Active discount',
    activeDesc: 'The discount is visible and applied.',
    inactiveDesc: 'The discount is disabled.',
    status: {
      ACTIVE: 'Active',
      SCHEDULED: 'Scheduled',
      EXPIRED: 'Expired',
      DISABLED: 'Disabled'
    },
    activate: 'Activate',
    deactivate: 'Deactivate',
    activated: 'Discount activated',
    deactivated: 'Discount deactivated',
    created: 'Discount created',
    createdDesc: 'The discount is now available.',
    updated: 'Discount updated',
    deleted: 'Discount deleted',
    createError: 'Unable to create discount.',
    updateError: 'Unable to update discount.',
    deleteDescription: 'The discount {name} will be permanently deleted.',
    deleteSelectedDescription:
      'Selected discounts will be permanently deleted.',
    deleteActiveWarning:
      'This discount is currently active and affects products.',
    viewProducts: 'View products',
    searchPlaceholder: 'Discount name...',
    allStatuses: 'All statuses',
    allTypes: 'All types',
    noPromos: 'No discounts yet',
    noPromosDesc: 'Create your first discount',
    noResults: 'No results',
    noResultsDesc: 'Try adjusting your filters',
    categoriesAndProducts: 'Categories & Products',
    selectCategories: 'Select categories',
    allCategories: 'All categories',
    productsInCategories: 'Available products',
    selectedProducts: 'Selected products',
    noProductsInCategories: 'No products in these categories',
    selectAll: 'Select all',
    deselectAll: 'Deselect all',
    clearProducts: 'Clear all',
    searchProducts: 'Search a product...',
    productsRequired: 'Please select at least one product'
  },
  dashboard: {
    title: 'Dashboard',
    recentActivity: 'Recent Activity',
    noActivity: 'No recent activity',
    customerActivity: 'Customer',
    staffActivity: 'Support',
    newOrder: 'placed a new order',
    newCustomer: 'joined as a new customer',
    orderStatusChanged: 'Order status updated to',
    createdProduct: 'Created product',
    updatedProduct: 'Updated product',
    createdCategory: 'Created category',
    updatedCategory: 'Updated category',
    createdDiscount: 'Created discount',
    updatedDiscount: 'Updated discount'
  }
};
