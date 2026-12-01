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
    required: COMMON.string('First name'),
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
/* ---------------------- Validation messages for Category ------------------------------- */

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
