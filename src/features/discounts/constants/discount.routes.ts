/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { SUCCESS_MESSAGES } from 'src/utils/constants/success-message.constant';

/* ************************************************************************ */
/*                                Constants                                */
/* ************************************************************************ */
export const Discount_ROUTE = {
  BASE: 'discount',

  /********************CREATE*********************/
  CREATE: {
    path: '',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.Discount.created,
    description: SUCCESS_MESSAGES.Discount.created,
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
    responseMessage: SUCCESS_MESSAGES.Discount.findAll,
    description: SUCCESS_MESSAGES.Discount.findAll,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
  /********************FIND_MOBILE*********************/
  FIND_MOBILE: {
    path: 'mobile',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.Discount.findAll,
    description: SUCCESS_MESSAGES.Discount.findAll,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
  /********************UPDATE*********************/
  UPDATE: {
    path: ':discountId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.Discount.updated,
    description: SUCCESS_MESSAGES.Discount.updated,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************DELETE*********************/
  DELETE: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.Discount.deleted,
    description: SUCCESS_MESSAGES.Discount.deleted,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************STATS*********************/
  STATS: {
    path: 'stats',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.Discount.stats,
    description: SUCCESS_MESSAGES.Discount.stats,
    errors: [ERRORS.auth.authRequired, ERRORS.auth.accessDenied],
  },
};
