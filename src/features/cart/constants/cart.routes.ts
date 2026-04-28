/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { SUCCESS_MESSAGES } from 'src/utils/constants/success-message.constant';

/* ************************************************************************ */
/*                                Constants                                 */
/* ************************************************************************ */
export const CART_ROUTE = {
  BASE: 'cart',

  /********************CREATE*********************/
  CREATE: {
    path: '',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.cart.created,
    description: SUCCESS_MESSAGES.cart.created,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************FIND_ALL*********************/
  FIND_ALL: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.cart.findAll,
    description: SUCCESS_MESSAGES.cart.findAll,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************UPDATE*********************/
  UPDATE: {
    path: ':cartItemId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.cart.updated,
    description: SUCCESS_MESSAGES.cart.updated,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************DELETE_ITEMS*********************/
  DELETE_ITEMS: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.cart.deleted,
    description: SUCCESS_MESSAGES.cart.deleted,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.product.productIdsNotFound,
    ],
  },
};
