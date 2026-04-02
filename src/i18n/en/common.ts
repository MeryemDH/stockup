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
      categoryIdsNotFound: 'Some category IDs do not exist'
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
        welcome: 'Welcome ! ',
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
    calendar: 'Calendar'
  },
  common: {
    search: 'Search…',
    create: 'Create',
    edit: 'Edit',
    delete: 'Delete',
    cancel: 'Cancel',
    save: 'Save',
    confirm: 'Confirm',
    actions: 'Actions',
    status: 'Status',
    active: 'Active',
    inactive: 'Inactive',
    blocked: 'Blocked',
    loading: 'Loading…',
    noResults: 'No results found',
    export: 'Export CSV',
    showing: 'Showing',
    of: 'of',
    results: 'results',
    previous: 'Previous',
    next: 'Next'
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
    toggle: 'Toggle theme',
  },
};
