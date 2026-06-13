/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants';
import { SUCCESS_MESSAGES } from 'src/utils/constants';

/* ------------------------------------------------------------------------ */
/*                         Customers Constants                             */
/* ------------------------------------------------------------------------ */

export const CUSTOMERS_ROUTE = {
  BASE: 'customers',

  /********************FIND-ALL*********************/
  FIND_ALL: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.customers.foundAll,
    description: SUCCESS_MESSAGES.customers.foundAll,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************FIND-ONE*********************/
  FIND_ONE: {
    path: ':customerId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.customers.found,
    description: SUCCESS_MESSAGES.customers.found,
    errors: [
      ERRORS.user.userNotFound,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
  /********************FIND-CUSTOMER-ORDERS*********************/
  FIND_CUSTOMER_ORDERS: {
    path: ':customerId/orders',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.customers.foundOrders,
    description: SUCCESS_MESSAGES.customers.foundOrders,
    errors: [
      ERRORS.nest.validation,
      ERRORS.user.userNotFound,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************UPDATE*********************/
  UPDATE_ME: {
    path: 'me/:customerId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.customers.updated,
    description: SUCCESS_MESSAGES.customers.updated,
    errors: [
      ERRORS.nest.validation,
      ERRORS.user.userNotFound,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  UPDATE_VERIFICATION_STATUS: {
    path: ':customerId/verification-status',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.customers.verificationStatusUpdated,
    description: SUCCESS_MESSAGES.customers.verificationStatusUpdated,
    errors: [
      ERRORS.nest.validation,
      ERRORS.user.userNotFound,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
  /********************GET-PROFILE*********************/
  ME: {
    path: 'me',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.auth.getMe,
    description: SUCCESS_MESSAGES.auth.getMe,
    errors: [ERRORS.auth.authRequired],
  },

  /********************STATS*********************/
  STATS: {
    path: 'stats',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.customers.stats,
    description: SUCCESS_MESSAGES.customers.stats,
    errors: [ERRORS.auth.authRequired, ERRORS.auth.accessDenied],
  },
};
