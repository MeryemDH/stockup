/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { SUCCESS_MESSAGES } from 'src/utils/constants/success-message.constant';

/* ************************************************************************ */
/*                                Constants                                 */
/* ************************************************************************ */
export const SETTINGS_ROUTE = {
  BASE: 'settings',

  /********************GET*********************/
  GET: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.settings.found,
    description: SUCCESS_MESSAGES.settings.found,
    errors: [ERRORS.auth.authRequired, ERRORS.auth.accessDenied],
  },

  /********************UPDATE*********************/
  UPDATE: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.settings.updated,
    description: SUCCESS_MESSAGES.settings.updated,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
};
