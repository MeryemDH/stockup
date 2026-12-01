/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import i18n from '@i18n/index';

/* --------------------------------------------------------------------------------- */
/*                                  Global Errors                                    */
/* --------------------------------------------------------------------------------- */
/**
 * GLOBAL_ERRORS is a predefined list of error codes and their corresponding messages.
 * The messages are dynamically retrieved using the i18n translation function.
 * This ensures error messages are localized based on the selected language.
 *
 * */
const GLOBAL_ERRORS = [
  /* ── nest (1xxx) ───────────────── */
  { code: 1000, message: () => i18n.t('errors.nest.notFound') },
  { code: 1001, message: () => i18n.t('errors.nest.unauthorized') },
  { code: 1002, message: () => i18n.t('errors.nest.accessDenied') },
  { code: 1003, message: () => i18n.t('errors.nest.validation') },
  { code: 1004, message: () => i18n.t('errors.nest.unexpectedError') },

  /* ── auth (2xxx) ───────────────── */
  { code: 2000, message: () => i18n.t('errors.auth.wrongCredentials') },
  { code: 2001, message: () => i18n.t('errors.auth.invalidCredentials') },
  { code: 2002, message: () => i18n.t('errors.auth.authRequired') },
  { code: 2003, message: () => i18n.t('errors.auth.authWrongFormat') },
  { code: 2004, message: () => i18n.t('errors.auth.emailIsAlreadyUsed') },
  { code: 2005, message: () => i18n.t('errors.auth.missingRefreshToken') },
  { code: 2006, message: () => i18n.t('errors.auth.invalidRefreshToken') },
  { code: 2007, message: () => i18n.t('errors.auth.accessDenied') },
  { code: 2008, message: () => i18n.t('errors.auth.emailIsAlreadyVerified') },
  {
    code: 2009,
    message: () => i18n.t('errors.auth.resetPasswordTokenIsNotExpired')
  },
  {
    code: 2010,
    message: () => i18n.t('errors.auth.invalidResetPasswordToken')
  },
  {
    code: 2011,
    message: () => i18n.t('errors.auth.resetPasswordTokenIsExpired')
  },
  { code: 2012, message: () => i18n.t('errors.auth.invalidResetCredentials') },
  { code: 2013, message: () => i18n.t('errors.auth.samePassword') },
  { code: 2014, message: () => i18n.t('errors.auth.phoneNumberIsAlreadyUsed') },
  { code: 2015, message: () => i18n.t('errors.auth.accountInactive') },
  { code: 2016, message: () => i18n.t('errors.auth.invalidTokenPayload') },
  { code: 2017, message: () => i18n.t('errors.auth.accessTokenExpired') },
  { code: 2018, message: () => i18n.t('errors.auth.jwtAccessSecretMissing') },
  { code: 2019, message: () => i18n.t('errors.auth.jwtRefreshSecretMissing') },

  /* ── user (3xxx) ───────────────── */
  { code: 3000, message: () => i18n.t('errors.user.userNotFound') },

  /* ── product (4xxx) ────────────── */
  { code: 4000, message: () => i18n.t('errors.product.productAlreadyExists') },
  { code: 4001, message: () => i18n.t('errors.product.productNotFound') },
  { code: 4002, message: () => i18n.t('errors.product.productIdsNotFound') },
  { code: 4004, message: () => i18n.t('errors.product.productHasActiveOrders') },

  /* ── category (5xxx) ───────────── */
  { code: 5000, message: () => i18n.t('errors.category.categoryNotFound') },
  {
    code: 5001,
    message: () => i18n.t('errors.category.categoryNameAlreadyUsed')
  },
  { code: 5002, message: () => i18n.t('errors.category.categoryIdsNotFound') },
  { code: 5003, message: () => i18n.t('errors.category.categoryHasProducts') },
  {
    code: 5004,
    message: () => i18n.t('errors.category.categoryHasProductsdesactivated')
  },

  /* ── internal-user (6xxx) ───────────── */

  { code: 6000, message: () => i18n.t('errors.internalUser.notFound') },
  { code: 6001, message: () => i18n.t('errors.internalUser.alreadyExists') },
  { code: 6002, message: () => i18n.t('errors.internalUser.idsNotFound')},
  { code: 6003, message: () => i18n.t('errors.internalUser.invalidRole')},
  { code: 6004, message: () => i18n.t('errors.internalUser.invalidStatus')},
  { code: 6005, message: () => i18n.t('errors.internalUser.adminModificationForbidden')},

  /* ── discount (7xxx) ───────────── */
  { code: 7000, message: () => i18n.t('errors.discount.invalidPercentage') },
  { code: 7001, message: () => i18n.t('errors.discount.invalidAmount') },
  { code: 7002, message: () => i18n.t('errors.discount.invalidDates') },
  { code: 7003, message: () => i18n.t('errors.discount.productsNotFound') },
  { code: 7004, message: () => i18n.t('errors.discount.productsConflict') },
  { code: 7005, message: () => i18n.t('errors.discount.notFound') },
  { code: 7006, message: () => i18n.t('errors.discount.alreadyExists') },
  { code: 7007, message: () => i18n.t('errors.discount.productsOutOfStock') },
  { code: 7008, message: () => i18n.t('errors.discount.invalidStartDate') },
  { code: 7009, message: () => i18n.t('errors.discount.discountExceedsPrice') },
  { code: 7010, message: () => i18n.t('errors.discount.productsConflictDetails') },
  { code: 7011, message: () => i18n.t('errors.discount.invalidEndDate') }
];

export default GLOBAL_ERRORS;
