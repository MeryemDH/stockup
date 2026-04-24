/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants';
import { SUCCESS_MESSAGES } from 'src/utils/constants';

/* ------------------------------------------------------------------------ */
/*                             AuthConstants                                */
/* ------------------------------------------------------------------------ */

/********************SIGN-UP*********************/
export const AUTH_ROUTE = {
  BASE: 'auth',
  SIGN_UP: {
    path: 'mobile/sign-up',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.auth.accountCreated,
    description: SUCCESS_MESSAGES.auth.accountCreated,
    errors: [ERRORS.nest.validation, ERRORS.auth.phoneNumberIsAlreadyUsed],
  },
  /*********************VERIFY-PIN*********************/
  VERIFY_PIN: {
    signUpPath: 'mobile/verify-pin',
    resetPinPath: 'mobile/verify-reset-pin',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.pinVerified,
    description: SUCCESS_MESSAGES.auth.pinVerified,
    errors: [
      ERRORS.nest.validation,
      ERRORS.user.userNotFound,
      ERRORS.auth.invalidPin,
      ERRORS.auth.accountInactive,
      ERRORS.auth.pinExpired,
    ],
  },
  /*********************RESEND-PIN*********************/
  RESEND_PIN: {
    path: 'mobile/resend-pin',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.pinResent,
    description: SUCCESS_MESSAGES.auth.pinResent,
    errors: [
      ERRORS.nest.validation,
      ERRORS.user.userNotFound,
      ERRORS.auth.userAlreadyVerified,
      ERRORS.auth.pinResendTooSoon,
      ERRORS.auth.invalidVerificationToken,
    ],
  },
  /********************SIGN-IN*********************/
  SIGN_IN: {
    dashboardPath: 'sign-in',
    mobilePath: 'mobile/sign-in',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.signIn,
    description: SUCCESS_MESSAGES.auth.signIn,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.wrongCredentials,
      ERRORS.auth.accountInactive,
    ],
  },

  /********************REFRESH-TOKENS*********************/
  REFRESH_TOKENS: {
    dashboardPath: 'refresh-tokens',
    mobilePath: 'mobile/refresh-tokens',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.tokensRefreshed,
    description: SUCCESS_MESSAGES.auth.tokensRefreshed,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.missingRefreshToken,
      ERRORS.auth.invalidRefreshToken,
      ERRORS.auth.accountInactive,
    ],
  },
  /********************SIGN-OUT*********************/
  SIGN_OUT: {
    dashboardPath: 'sign-out',
    mobilePath: 'mobile/sign-out',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.signOut,
    description: SUCCESS_MESSAGES.auth.signOut,
    errors: [],
  },

  /********************GET-PROFILE*********************/
  ME: {
    path: 'mobile/me',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.getMe,
    description: SUCCESS_MESSAGES.auth.getMe,
    errors: [ERRORS.auth.authRequired],
  },
  /********************COOKIES*********************/
  AUTH_COOKIES: {
    REFRESH_TOKEN: 'refresh_token',
  },
  /********************FORGOT-PASSWORD*********************/
  FORGOT_PASSWORD: {
    dashboardPath: 'forgot-password',
    mobilePath: 'mobile/forgot-password',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.forgotPassword,
    mobileResponseMessage: SUCCESS_MESSAGES.auth.forgotPassword,
    description: SUCCESS_MESSAGES.auth.forgotPassword,
    errors: [
      ERRORS.nest.validation,
      ERRORS.user.userNotFound,
      ERRORS.auth.accountInactive,
      ERRORS.auth.resetPasswordTokenIsNotExpired,
    ],
  },

  /********************RESET-PASSWORD*********************/
  RESET_PASSWORD: {
    dashboardPath: 'reset-password',
    mobilePath: 'mobile/reset-password',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.resetPassword,
    description: SUCCESS_MESSAGES.auth.resetPassword,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.invalidResetPasswordToken,
      ERRORS.auth.resetPasswordTokenIsExpired,
      ERRORS.auth.accountInactive,
      ERRORS.auth.samePassword,
      ERRORS.auth.invalidResetCredentials,
    ],
  },
  /********************COMPLETE-SIGN-UP*********************/
  COMPLETE_SIGN_UP: {
    path: 'mobile/complete-profile',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.profileCompleted,
    description: SUCCESS_MESSAGES.auth.profileCompleted,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.invalidVerificationToken,
      ERRORS.auth.accountNotVerified,
      ERRORS.auth.accountInactive,
    ],
  },
};
