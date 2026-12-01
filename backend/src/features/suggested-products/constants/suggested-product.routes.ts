/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { SUCCESS_MESSAGES } from 'src/utils/constants/success-message.constant';

/* ************************************************************************ */
/*                                Constants                                 */
/* ************************************************************************ */
export const SUGGESTED_PRODUCT_ROUTE = {
  BASE: 'suggested-products',

  /********************CREATE (mobile)*********************/
  CREATE: {
    path: 'mobile',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.suggestedProduct.created,
    description: SUCCESS_MESSAGES.suggestedProduct.created,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************DASHBOARD_FIND_ALL*********************/
  DASHBOARD_FIND_ALL: {
    path: 'dashboard',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.suggestedProduct.foundAll,
    description: SUCCESS_MESSAGES.suggestedProduct.foundAll,
    errors: [ERRORS.auth.authRequired, ERRORS.auth.accessDenied],
  },

  /********************DASHBOARD_UPDATE_STATUS*********************/
  DASHBOARD_UPDATE_STATUS: {
    path: 'dashboard/:suggestionId/status',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.suggestedProduct.statusUpdated,
    description: SUCCESS_MESSAGES.suggestedProduct.statusUpdated,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.suggestedProduct.notFound,
    ],
  },
};
