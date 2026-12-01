/* -------------------------------------------------------------------------- */
/*                                 Error Codes                                */
/* -------------------------------------------------------------------------- */

import { HttpStatus } from '@nestjs/common';

export interface Error {
  readonly code: number;
  readonly message: string;
  readonly status: HttpStatus;
}

export const ERRORS = {
  /* ── nest (1xxx) ────────────────────────────────────────────────── */
  nest: {
    notFound: {
      code: 1000,
      message: 'Route not found',
      status: HttpStatus.NOT_FOUND,
    },
    unauthorized: {
      code: 1001,
      message: 'Unauthorized',
      status: HttpStatus.UNAUTHORIZED,
    },
    accessDenied: {
      code: 1002,
      message: 'Access denied permissions required',
      status: HttpStatus.FORBIDDEN,
    },
    validation: {
      code: 1003,
      message: 'Validation error',
      status: HttpStatus.BAD_REQUEST,
    },
    unexpectedError: {
      code: 1004,
      message: 'An unexpected error occurred. Please try again later',
      status: HttpStatus.INTERNAL_SERVER_ERROR,
    },
  },

  /* ── auth (2xxx) ────────────────────────────────────────────────── */
  auth: {
    wrongCredentials: {
      code: 2000,
      message: 'Wrong credentials',
      status: HttpStatus.BAD_REQUEST,
    },
    invalidCredentials: {
      code: 2001,
      message: 'Invalid credentials',
      status: HttpStatus.UNAUTHORIZED,
    },
    authRequired: {
      code: 2002,
      message: 'Authorization is required',
      status: HttpStatus.UNAUTHORIZED,
    },
    authWrongFormat: {
      code: 2003,
      message: 'Authorization must be of format Bearer <token>',
      status: HttpStatus.UNAUTHORIZED,
    },
    emailIsAlreadyUsed: {
      code: 2004,
      message: 'Email is already used',
      status: HttpStatus.CONFLICT,
    },

    missingRefreshToken: {
      code: 2005,
      message: 'Missing refresh token',
      status: HttpStatus.UNAUTHORIZED,
    },
    invalidRefreshToken: {
      code: 2006,
      message: 'Invalid refresh token',
      status: HttpStatus.UNAUTHORIZED,
    },
    accessDenied: {
      code: 2007,
      message: 'Access denied permissions required',
      status: HttpStatus.FORBIDDEN,
    },
    emailIsAlreadyVerified: {
      code: 2008,
      message: 'Email is already verified',
      status: HttpStatus.CONFLICT,
    },
    resetPasswordTokenIsNotExpired: {
      code: 2009,
      message: "Reset password token hasn't expired yet",
      status: HttpStatus.BAD_REQUEST,
    },
    invalidResetPasswordToken: {
      code: 2010,
      message: 'Invalid reset password token',
      status: HttpStatus.BAD_REQUEST,
    },
    resetPasswordTokenIsExpired: {
      code: 2011,
      message: 'Reset password token has expired',
      status: HttpStatus.BAD_REQUEST,
    },

    invalidResetCredentials: {
      status: HttpStatus.BAD_REQUEST,
      code: 2012,
      message: 'Invalid reset credentials',
    },

    samePassword: {
      code: 2013,
      message: 'New password must be different from old password',
      status: HttpStatus.BAD_REQUEST,
    },
    phoneNumberIsAlreadyUsed: {
      code: 2014,
      message: 'Phone number is already used',
      status: HttpStatus.CONFLICT,
    },
    accountInactive: {
      code: 2015,
      message: 'Account is inactive .',
      status: HttpStatus.FORBIDDEN,
    },
    invalidTokenPayload: {
      code: 2016,
      message: 'Invalid token payload',
      status: HttpStatus.UNAUTHORIZED,
    },
    accessTokenExpired: {
      code: 2017,
      message: 'Access token has expired',
      status: HttpStatus.UNAUTHORIZED,
    },
    jwtAccessSecretMissing: {
      code: 2018,
      message: 'Missing required environment variable: JWT_ACCESS_SECRET',
      status: HttpStatus.INTERNAL_SERVER_ERROR,
    },
    jwtRefreshSecretMissing: {
      code: 2019,
      message: 'Missing required environment variable: JWT_REFRESH_SECRET',
      status: HttpStatus.INTERNAL_SERVER_ERROR,
    },
    invalidPin: {
      code: 2020,
      message: 'Invalid verification PIN',
      status: HttpStatus.BAD_REQUEST,
    },
    pinExpired: {
      code: 2021,
      message: 'Verification PIN has expired',
      status: HttpStatus.BAD_REQUEST,
    },
    noPinFound: {
      code: 2022,
      message: 'No valid PIN found. Please request a new PIN.',
      status: HttpStatus.BAD_REQUEST,
    },
    userAlreadyVerified: {
      code: 2023,
      message: 'User is already verified',
      status: HttpStatus.BAD_REQUEST,
    },
    invalidVerificationToken: {
      code: 2024,
      message: 'Invalid verification token',
      status: HttpStatus.BAD_REQUEST,
    },
    verificationTokenExpired: {
      code: 2025,
      message: 'Verification token has expired',
      status: HttpStatus.BAD_REQUEST,
    },
    jwtVerificationSecretMissing: {
      code: 2026,
      message: 'Missing required environment variable: JWT_VERIFICATION_SECRET',
      status: HttpStatus.INTERNAL_SERVER_ERROR,
    },
    pinResendTooSoon: {
      code: 2027,
      message:
        'PIN was sent recently. Please wait before requesting a new PIN.',
      status: HttpStatus.TOO_MANY_REQUESTS,
    },
    accountNotVerified: {
      code: 2028,
      message: 'Account is not verified',
      status: HttpStatus.FORBIDDEN,
    },
    shopNameAlreadyExists: {
      code: 2029,
      message: 'Shop name is already used',
      status: HttpStatus.CONFLICT,
    },
    usernameAlreadyExists: {
      code: 2030,
      message: 'Username is already used',
      status: HttpStatus.CONFLICT,
    },
  },
  /* ── user (3xxx) ────────────────────────────────────────────────── */
  user: {
    userNotFound: {
      code: 3000,
      message: 'User not found',
      status: HttpStatus.NOT_FOUND,
    },
    profileNotFound: {
      code: 3001,
      message: 'User profile not found',
      status: HttpStatus.NOT_FOUND,
    },
  },

  /* ── product (4xxx) ─────────────────────────────────────────────── */
  product: {
    productAlreadyExists: {
      code: 4000,
      message: 'A product with this name already exists',
      status: HttpStatus.CONFLICT,
    },
    productNotFound: {
      code: 4001,
      message: 'Product not found',
      status: HttpStatus.NOT_FOUND,
    },
    productIdsNotFound: {
      code: 4002,
      message: 'some product IDs do not exist',
      status: HttpStatus.NOT_FOUND,
    },
    outOfStock: {
      code: 4003,
      message: 'Product is out of stock',
      status: HttpStatus.BAD_REQUEST,
    },
    productHasActiveOrders: {
      code: 4004,
      message:
        'Cannot delete product with active orders (pending, confirmed or shipped)',
      status: HttpStatus.CONFLICT,
    },
  },
  /* ── category (5xxx) ────────────────────────────────────────────── */
  category: {
    categoryNotFound: {
      code: 5000,
      message: 'Category not found',
      status: HttpStatus.NOT_FOUND,
    },
    categoryNameAlreadyUsed: {
      code: 5001,
      message: 'Category name is already used',
      status: HttpStatus.CONFLICT,
    },
    categoryIdsNotFound: {
      code: 5002,
      message: 'some category IDs do not exist',
      status: HttpStatus.NOT_FOUND,
    },
    categoryHasProducts: {
      code: 5003,
      message: 'Cannot delete category with associated products',
      status: HttpStatus.CONFLICT,
    },
    categoryDesactivatedHasProducts: {
      code: 5004,
      message: 'Cannot deactivate category with associated products',
      status: HttpStatus.CONFLICT,
    },
  },

  internalUsers: {
    userNotFound: {
      code: 6000,
      message: 'Internal user not found',
      status: HttpStatus.NOT_FOUND,
    },
    userAlreadyExists: {
      code: 6001,
      status: HttpStatus.CONFLICT,
      message: 'User already exists with this email or username',
    },
    userIdsNotFound: {
      code: 6002,
      status: HttpStatus.NOT_FOUND,
      message: 'One or more user IDs not found',
    },
    invalidRole: {
      code: 6003,
      status: HttpStatus.BAD_REQUEST,
      message: 'Invalid user role provided',
    },
    invalidStatus: {
      code: 6004,
      status: HttpStatus.BAD_REQUEST,
      message: 'Invalid account status provided',
    },
    cannotModifyAdmin: {
      code: 6005,
      status: HttpStatus.FORBIDDEN,
      message: 'Cannot modify or delete an ADMIN user',
    },
    cannotModifySelf: {
      code: 6006,
      status: HttpStatus.FORBIDDEN,
      message: 'You cannot modify or delete your own account',
    },
  },
  Discount: {
    invalidPercentage: {
      code: 7000,
      status: HttpStatus.BAD_REQUEST,
      message: 'percentage must be between 0 and 100',
    },
    invalidAmount: {
      code: 7001,
      status: HttpStatus.BAD_REQUEST,
      message: 'The discount amount must be positive',
    },
    invalidDates: {
      code: 7002,
      status: HttpStatus.BAD_REQUEST,
      message: 'startDate must be before endDate',
    },
    productsNotFound: {
      code: 7003,
      status: HttpStatus.BAD_REQUEST,
      message: 'One or more products not found',
    },
    productsConflict: {
      code: 7004,
      status: HttpStatus.BAD_REQUEST,
      message: 'These products already have an active or scheduled Discount',
    },
    notFound: {
      code: 7005,
      status: HttpStatus.NOT_FOUND,
      message: 'Discount not found',
    },
    alreadyExists: {
      code: 7006,
      status: HttpStatus.CONFLICT,
      message: 'A Discount with this name already exists',
    },
    productsOutOfStock: {
      code: 7007,
      status: HttpStatus.BAD_REQUEST,
      message: 'One or more products are out of stock',
    },
    invalidStartDate: {
      code: 7008,
      status: HttpStatus.BAD_REQUEST,
      message: 'startDate must be in the future or today',
    },
    discountExceedsPrice: {
      code: 7009,
      status: HttpStatus.BAD_REQUEST,
      message: 'The discount amount exceeds the product price',
    },
    productsConflictDetails: {
      code: 7010,
      status: HttpStatus.BAD_REQUEST,
      message:
        'One or more products are already assigned to an overlapping promotion. ' +
        'A product can only be added if the existing promotion ends before the new one starts.',
    },
    invalidEndDate: {
      code: 7011,
      status: HttpStatus.BAD_REQUEST,
      message: 'endDate must be in the future or today',
    },
  },
  cart: {
    notFound: {
      code: 8000,
      message: 'Cart not found',
      status: HttpStatus.NOT_FOUND,
    },
    itemNotFound: {
      code: 8001,
      status: HttpStatus.NOT_FOUND,
      message: 'Cart item not found or does not belong to this cart',
    },
    exceedsStock: {
      code: 8002,
      status: HttpStatus.BAD_REQUEST,
      message: 'Requested quantity exceeds available stock',
    },
    exceedsMaxPerOrder: {
      code: 8003,
      status: HttpStatus.BAD_REQUEST,
      message: 'Requested quantity exceeds the maximum allowed per order',
    },
    empty: {
      code: 8004,
      status: HttpStatus.BAD_REQUEST,
      message: 'Cart is empty',
    },
    quantityBelowMin: {
      code: 8005,
      status: HttpStatus.BAD_REQUEST,
      message: 'Quantity cannot be less than 1',
    },
  },
  order: {
    notFound: {
      code: 9000,
      status: HttpStatus.NOT_FOUND,
      message: 'Order not found',
    },
    insufficientStock: {
      code: 9001,
      status: HttpStatus.BAD_REQUEST,
      message: 'One or more products do not have sufficient stock',
    },
    productUnavailable: {
      code: 9002,
      status: HttpStatus.BAD_REQUEST,
      message: 'One or more products are no longer available',
    },
    belowMinAmount: {
      code: 9003,
      status: HttpStatus.BAD_REQUEST,
      message: 'Order total is below the minimum required amount {{min}}',
    },
  },

  /* ── customNotification (10xxx) ─────────────────────────────────── */
  customNotification: {
    notFound: {
      code: 10000,
      message: 'one or more custom notification not found',
      status: HttpStatus.NOT_FOUND,
    },
    cannotEditSent: {
      code: 10001,
      message: 'Cannot modify a notification that has already been sent',
      status: HttpStatus.CONFLICT,
    },
    scheduledInPast: {
      code: 10002,
      message: 'Scheduled date cannot be in the past',
      status: HttpStatus.BAD_REQUEST,
    },
    scheduledBeforeCurrent: {
      code: 10003,
      message: 'New scheduled date must be after the current scheduled date',
      status: HttpStatus.BAD_REQUEST,
    },
  },
  /* ── notification (11xxx) ───────────────────────────────────────── */
  notification: {
    notFound: {
      code: 11000,
      message: 'One or more notifications not found',
      status: HttpStatus.NOT_FOUND,
    },
  },
  /* ── Recommendation (12xxx) ───────────────────────────────────────── */

  homeBanner: {
    notFound: {
      code: 17000,
      message: 'One or more home banners not found',
      status: HttpStatus.NOT_FOUND,
    },
    invalidDates: {
      code: 17001,
      message: 'startAt must be before endAt',
      status: HttpStatus.BAD_REQUEST,
    },
    targetValueRequired: {
      code: 17002,
      message: 'targetValue is required when a banner target is selected',
      status: HttpStatus.BAD_REQUEST,
    },
    invalidTargetUrl: {
      code: 17003,
      message: 'targetValue must be a valid http(s) URL for URL banners',
      status: HttpStatus.BAD_REQUEST,
    },
    productNotFound: {
      code: 17004,
      message: 'Banner target product not found',
      status: HttpStatus.NOT_FOUND,
    },
    categoryNotFound: {
      code: 17005,
      message: 'Banner target category not found',
      status: HttpStatus.NOT_FOUND,
    },
  },

  recommendation: {
    notFound: {
      code: 12000,
      message: 'No recommendations found for this user',
      status: HttpStatus.NOT_FOUND,
    },
    /* ── Interactions (13xxx) ───────────────────────────────────────── */

    noInteractionsFound: {
      code: 13000,
      message: 'No interactions found to compute recommendations',
      status: HttpStatus.BAD_REQUEST,
    },
  },
  /* ── Favorite (15xxx) ───────────────────────────────────────── */
  favorite: {
    productNotFound: {
      code: 15000,
      message: 'Product not found',
      status: HttpStatus.NOT_FOUND,
    },
    notFound: {
      code: 15001,
      message: 'Favorite not found',
      status: HttpStatus.NOT_FOUND,
    },
  },

  /* ── suggestedProduct (14xxx) ───────────────────────────────────── */
  suggestedProduct: {
    notFound: {
      code: 14000,
      message: 'Suggested product not found',
      status: HttpStatus.NOT_FOUND,
    },
  },
  /* ── analytics (16xxx) ─────────────────────────────────────────── */
  analytics: {
    queryFailed: {
      code: 16000,
      message: 'Failed to fetch analytics data',
      status: HttpStatus.INTERNAL_SERVER_ERROR,
    },
    noData: {
      code: 16001,
      message: 'No analytics data available',
      status: HttpStatus.NOT_FOUND,
    },
  },

  /* ── report (17xxx) ────────────────────────────────────────────── */
  report: {
    notFound: {
      code: 17000,
      message: 'Report not found',
      status: HttpStatus.NOT_FOUND,
    },
  },
} as const satisfies Record<string, Record<string, Error>>;
