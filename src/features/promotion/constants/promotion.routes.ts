/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { SUCCESS_MESSAGES } from 'src/utils/constants/success-message.constant';

/* ************************************************************************ */
/*                                Constants                                */
/* ************************************************************************ */
export const PROMOTION_ROUTE = {
  BASE: 'promotion',

  /********************CREATE*********************/
  CREATE: {
    path: '',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.promotion.created,
    description: SUCCESS_MESSAGES.promotion.created,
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
    responseMessage: SUCCESS_MESSAGES.promotion.findAll,
    description: SUCCESS_MESSAGES.promotion.findAll,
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
    responseMessage: SUCCESS_MESSAGES.promotion.findAll,
    description: SUCCESS_MESSAGES.promotion.findAll,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
  /********************UPDATE*********************/
  UPDATE: {
    path: ':promotionId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.promotion.updated,
    description: SUCCESS_MESSAGES.promotion.updated,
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
    responseMessage: SUCCESS_MESSAGES.promotion.deleted,
    description: SUCCESS_MESSAGES.promotion.deleted,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
};
