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
    minLength: 'Password must be at least 8 characters',
    maxLength: 'Password cannot exceed 50 characters',
    weak: 'Password must contain at least 1 uppercase letter, 1 lowercase letter, 1 digit and 1 special character',
    mismatch: 'Passwords do not match',
  },

  /* ── firstName ───────────────────────────────────────────────────────── */
  firstName: {
    required: COMMON.required('First name'),
    string: COMMON.string('First name'),
    max: 'First name cannot exceed 50 characters',
  },

  /* ── lastName ────────────────────────────────────────────────────────── */
  lastName: {
    required: COMMON.required('Last name'),
    string: COMMON.string('Last name'),
    max: 'Last name cannot exceed 50 characters',
  },

  /* ── phone ───────────────────────────────────────────────────────────── */
  phone: {
    invalid: 'Phone number is invalid',
    string: COMMON.string('Phone number'),
  },
  role: {
    invalid: 'Role must be either ADMIN or USER',
  },
  accountStatus: {
    invalid: 'Account status must be either ACTIVE',
  },
  /* ── product ─────────────────────────────────────────────────────────── */
  product: {
    name: {
      required: COMMON.required('Product name'),
      string: COMMON.string('Product name'),
    },
    description: {
      string: COMMON.string('Product description'),
      required: COMMON.required('Product description'),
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
    image: {
      cloudinaryId: {
        string: 'cloudinaryId must be a string',
        required: 'cloudinaryId is required',
      },
      url: {
        url: 'Each image URL must be a valid URL',
        required: 'Image URL is required',
      },
      order: {
        int: 'order must be an integer',
        min: 'order must be at least 0',
      },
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
    categoryIds: {
      array: COMMON.array('categoryIds'),
      minSize: COMMON.minSize('categoryIds', 1),
      string: COMMON.string('Each categoryId'),
    },
  },

  stockStatus: {
    invalid: 'stockStatus must be a valid StockStatus',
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
