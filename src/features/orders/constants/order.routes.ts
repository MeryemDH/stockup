/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { SUCCESS_MESSAGES } from 'src/utils/constants/success-message.constant';

/* ************************************************************************ */
/*                                Constants                                 */
/* ************************************************************************ */
export const ORDER_ROUTE = {
  BASE: 'orders',

  /********************CREATE*********************/
  CREATE: {
    path: '',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.order.created,
    description: SUCCESS_MESSAGES.order.created,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.cart.empty,
      ERRORS.order.productUnavailable,
      ERRORS.order.insufficientStock,
    ],
  },

  /********************UPDATE_STATUS*********************/
  UPDATE_STATUS: {
    path: ':orderId/status',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.order.statusUpdated,
    description: SUCCESS_MESSAGES.order.statusUpdated,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.order.notFound,
    ],
  },
};
