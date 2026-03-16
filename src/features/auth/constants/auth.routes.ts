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
    path: 'sign-up',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.auth.accountCreated,
    description: SUCCESS_MESSAGES.auth.accountCreated,
    errors: [ERRORS.nest.validation, ERRORS.auth.emailIsAlreadyUsed],
  },
  /********************SIGN-IN*********************/
  SIGN_IN: {
    path: 'sign-in',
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
    path: 'refresh-tokens',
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
    path: 'sign-out',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.signOut,
    description: SUCCESS_MESSAGES.auth.signOut,
    errors: [],
  },

  /********************GET-PROFILE*********************/
  ME: {
    path: 'me',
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
    path: 'forgot-password',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.forgotPassword,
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
    path: 'reset-password',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.resetPassword,
    description: SUCCESS_MESSAGES.auth.resetPassword,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.invalidResetPasswordToken,
      ERRORS.auth.resetPasswordTokenIsExpired,
      ERRORS.auth.accountInactive,
      ERRORS.auth.samePassword,
      ERRORS.auth.invalidresetCredentials,
    ],
  },
};
