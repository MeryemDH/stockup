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
  {
    code: 1000,
    message: () => i18n.t('errors.nest.notFound')
  },
  {
    code: 1001,
    message: () => i18n.t('errors.nest.unauthorized')
  },
  {
    code: 1002,
    message: () => i18n.t('errors.nest.accessDenied')
  },
  {
    code: 1003,
    message: () => i18n.t('errors.nest.validation')
  },
  {
    code: 1004,
    message: () => i18n.t('errors.nest.unexpectedError')
  },
  {
    code: 2000,
    message: () => i18n.t('errors.auth.wrongCredentials')
  },
  {
    code: 2001,
    message: () => i18n.t('errors.auth.authRequired')
  },
  {
    code: 2002,
    message: () => i18n.t('errors.auth.authWrongFormat')
  },
  {
    code: 2003,
    message: () => i18n.t('errors.auth.emailIsAlreadyUsed')
  },
  {
    code: 2004,
    message: () => i18n.t('errors.auth.missingRefreshToken')
  },
  {
    code: 2005,
    message: () => i18n.t('errors.auth.invalidRefreshToken')
  },
  {
    code: 2006,
    message: () => i18n.t('errors.auth.accessDenied')
  },
  {
    code: 2008,
    message: () => i18n.t('errors.auth.emailIsAlreadyVerified')
  },
  {
    code: 2009,
    message: () => i18n.t('errors.auth.pinCodeResendLimit')
  },
  {
    code: 2010,
    message: () => i18n.t('errors.auth.pinCodeIsExpired')
  },
  {
    code: 2011,
    message: () => i18n.t('errors.auth.invalidPinCode')
  },
  {
    code: 2012,
    message: () => i18n.t('errors.auth.emailIsNotVerified')
  },
  {
    code: 2013,
    message: () => i18n.t('errors.auth.resetPasswordTokenIsNotExpired')
  },
  {
    code: 2014,
    message: () => i18n.t('errors.auth.invalidResetPasswordToken')
  },
  {
    code: 2015,
    message: () => i18n.t('errors.auth.resetPasswordTokenIsExpired')
  },
  {
    code: 2016,
    message: () => i18n.t('errors.auth.samePassword')
  },
  {
    code: 2017,
    message: () => i18n.t('errors.auth.nextEmailNotFound')
  },
  {
    code: 2018,
    message: () => i18n.t('errors.auth.phoneNumberIsAlreadyUsed')
  },
  {
    code: 2019,
    message: () => i18n.t('errors.auth.invalidCurrentPassword')
  },
  {
    code: 2020,
    message: () => i18n.t('errors.auth.externalApiKeyRequired')
  },
  {
    code: 2021,
    message: () => i18n.t('errors.auth.invalidExternalApiKey')
  },
  {
    code: 2022,
    message: () => i18n.t('errors.auth.deleteAccountTokenIsNotExpired')
  },
  {
    code: 2023,
    message: () => i18n.t('errors.auth.invalidDeleteAccountToken')
  },
  {
    code: 2024,
    message: () => i18n.t('errors.auth.deleteAccountTokenIsExpired')
  },
  {
    code: 3000,
    message: () => i18n.t('errors.user.notFound')
  },
  {
    code: 3001,
    message: () => i18n.t('errors.user.mismatchRoleEstablishment')
  },
  {
    code: 3002,
    message: () => i18n.t('errors.user.updateFailed')
  },

  {
    code: 5000,
    message: () => i18n.t('errors.userProfile.notFound')
  }
];

export default GLOBAL_ERRORS;