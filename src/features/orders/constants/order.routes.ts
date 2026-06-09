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
    path: 'dashboard/status/:orderId',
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

  /********************FIND_MY_ORDERS (mobile)*********************/
  FIND_MY_ORDERS: {
    path: 'mobile',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.order.foundAll,
    description: SUCCESS_MESSAGES.order.foundAll,
    errors: [ERRORS.auth.authRequired, ERRORS.auth.accessDenied],
  },

  /********************FIND_MY_ORDER (mobile)*********************/
  FIND_MY_ORDER: {
    path: 'mobile/:orderId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.order.found,
    description: SUCCESS_MESSAGES.order.found,
    errors: [
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.order.notFound,
    ],
  },

  /********************FIND_MY_ORDER_STATUS (mobile)*********************/
  FIND_MY_ORDER_STATUS: {
    path: 'mobile/status/:orderId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.order.statusFound,
    description: SUCCESS_MESSAGES.order.statusFound,
    errors: [
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.order.notFound,
    ],
  },

  /********************DASHBOARD_FIND_ALL*********************/
  DASHBOARD_FIND_ALL: {
    path: 'dashboard',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.order.foundAll,
    description: SUCCESS_MESSAGES.order.foundAll,
    errors: [ERRORS.auth.authRequired, ERRORS.auth.accessDenied],
  },

  /********************DASHBOARD_FIND_ONE*********************/
  DASHBOARD_FIND_ONE: {
    path: 'dashboard/:orderId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.order.found,
    description: SUCCESS_MESSAGES.order.found,
    errors: [
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.order.notFound,
    ],
  },

  /********************STATS*********************/
  STATS: {
    path: 'dashboard/stats',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.order.stats,
    description: SUCCESS_MESSAGES.order.stats,
    errors: [ERRORS.auth.authRequired, ERRORS.auth.accessDenied],
  },
};
