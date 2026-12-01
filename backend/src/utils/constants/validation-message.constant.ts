/* -------------------------------------------------------------------------- */
/*                                 Validation Messages                        */
/* -------------------------------------------------------------------------- */

/* ---------------------- Common reusable messages -------------------------- */
const COMMON = {
  required: (field: string) => `${field} is required`,
  string: (field: string) => `${field} must be a string`,
  number: (field: string) => `${field} must be a number`,
  boolean: (field: string) => `${field} must be a boolean`,
  positive: (field: string) => `${field} must be a positive number`,
  array: (field: string) => `${field} must be an array`,
  url: (field: string) => `${field} must be a valid URL`,
  minSize: (field: string, min: number) =>
    `${field} must contain at least ${min} item(s)`,
  minValue: (field: string, min: number) => `${field} must be at least ${min}`,
};

/* ---------------------- Validation messages ------------------------------- */
export const VALIDATION_MESSAGES = {
  /* ── email ────────────────────────────────────────────────────────────── */
  email: {
    invalid: 'Invalid email address',
    required: COMMON.required('Email address'),
  },

  /* ── password ─────────────────────────────────────────────────────────── */
  password: {
    required: COMMON.required('Password'),
    minLength: 'Password must be at least 6 characters',
    maxLength: 'Password cannot exceed 50 characters',
    weak: 'Password must be between 6 and 50 characters, cannot be only whitespace, and cannot contain line breaks',
    mismatch: 'Passwords do not match',
  },

  /* ── username ────────────────────────────────────────────────────────── */
  username: {
    required: COMMON.required('Username'),
    string: COMMON.string('Username'),
    max: 'Username cannot exceed 50 characters',
  },

  /* ── shopName ────────────────────────────────────────────────────────── */
  shopName: {
    required: COMMON.required('Shop name'),
    string: COMMON.string('Shop name'),
  },
  /* ── city ────────────────────────────────────────────────────────────── */
  city: {
    required: 'City is required',
  },
  /* ── postal code ────────────────────────────────────────────────────────────── */
  postalCode: {
    required: 'Postal code is required',
    invalid: 'Postal code must contain exactly 4 digits',
  },
  /* ── mapsUrl ────────────────────────────────────────────────────────────── */
  mapsUrl: {
    required: 'Google Maps URL is required',
    invalid: 'Invalid URL format',
  },

  /* ── phone ───────────────────────────────────────────────────────────── */
  phone: {
    invalid: 'Phone number is invalid',
    string: COMMON.string('Phone number'),
    required: COMMON.required('Phone number'),
  },

  /* ── address ─────────────────────────────────────────────────────────── */
  address: {
    required: COMMON.required('Address'),
    string: COMMON.string('Address'),
  },
  role: {
    invalid: 'Role must be either ADMIN or USER',
  },
  accountStatus: {
    invalid: 'Account status must be either ACTIVE',
  },

  pin: {
    required: 'PIN is required',
    length: 'PIN must be exactly 4 characters',
    invalid: 'PIN must contain exactly 4 digits',
  },
  verificationToken: {
    required: 'Verification token is required',
  },

  resetToken: {
    required: 'Reset token is required',
  },
  /* ── product ─────────────────────────────────────────────────────────── */
  product: {
    name: {
      required: COMMON.required('Product name'),
      string: COMMON.string('Product name'),
      max: 'Product name cannot exceed 100 characters',
    },
    description: {
      string: COMMON.string('Product description'),
      required: COMMON.required('Product description'),
      max: 'Product description cannot exceed 255 characters',
    },
    price: {
      required: COMMON.required('Price'),
      number: COMMON.number('Price'),
      min: COMMON.minValue('Price', 0),
    },
    stock: {
      required: COMMON.required('Stock'),
      number: COMMON.number('Stock'),
      min: COMMON.minValue('Stock', 0),
    },
    imageUrl: {
      required: COMMON.required('Image URL'),
      url: COMMON.url('Image URL'),
    },
    isActive: {
      required: COMMON.required('isActive'),
      boolean: COMMON.boolean('isActive'),
    },

    productIds: {
      array: COMMON.array('productIds'),
      minSize: COMMON.minSize('productIds', 1),
      string: COMMON.string('Each productId'),
    },

    images: {
      array: 'images must be an array',
      minSize: 'At least one image is required',
      maxSize: 'No more than 5 images are allowed',
      required: 'Images are required',
    },
    maxQuantityPerOrder: {
      number: COMMON.number('maxQuantityPerOrder'),
      min: COMMON.minValue('maxQuantityPerOrder', 1),
    },
  },

  /* ── pagination ──────────────────────────────────────────────────────── */
  pagination: {
    page: {
      number: COMMON.number('Page'),
      min: COMMON.minValue('Page', 1),
    },
    limit: {
      number: COMMON.number('Limit'),
      min: COMMON.minValue('Limit', 1),
    },
  },

  category: {
    /* ── name ────────────────────────────────────────────────────────────── */
    name: {
      required: COMMON.required('Category name'),
      string: COMMON.string('Category name'),
      max: 'Category name cannot exceed 100 characters',
    },
    /* ── description ────────────────────────────────────────────────────────────── */

    description: {
      string: COMMON.string('Category description'),
      max: 'Category description cannot exceed 255 characters',
    },
    /* ── isActive ────────────────────────────────────────────────────────────── */

    isActive: {
      boolean: COMMON.boolean('Category active status'),
    },

    /* ── categoryIds ────────────────────────────────────────────────────────────── */
    categoryIds: {
      array: COMMON.array('categoryIds'),
      minSize: COMMON.minSize('categoryIds', 1),
      string: COMMON.string('Each categoryId'),
    },

    /* ── isPopular ────────────────────────────────────────────────────────────── */
    isPopular: {
      boolean: COMMON.boolean('Category popularity status'),
    },

    /* ── isNew ───────────────────────────────────────────────────────────────── */
    isNew: {
      boolean: COMMON.boolean('Category new status'),
    },
  },

  stockStatus: {
    invalid: 'stockStatus must be a valid StockStatus',
  },

  internalUsers: {
    userNotFound: 'Internal user not found',
    userAlreadyExists: 'User already exists with this email',
    userIdsNotFound: 'One or more user IDs not found',
  },
  customers: {
    userNotFound: 'Customer not found',
  },

  /* ── generic fields ──────────────────────────────────────────────────── */
  field: {
    required: COMMON.required('This field'),
    string: COMMON.string('This field'),
    number: COMMON.number('This field'),
    boolean: COMMON.boolean('This field'),
    positive: COMMON.positive('This field'),
  },
};
