/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants';
import { SUCCESS_MESSAGES } from 'src/utils/constants';

/* ------------------------------------------------------------------------ */
/*                           Product Constants                               */
/* ------------------------------------------------------------------------ */

export const PRODUCT_ROUTE = {
  BASE: 'products',

  /********************CREATE*********************/
  CREATE: {
    path: '',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.product.created,
    description: SUCCESS_MESSAGES.product.created,
    errors: [
      ERRORS.nest.validation,
      ERRORS.category.categoryNotFound,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************UPDATE*********************/
  UPDATE: {
    path: ':productId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.product.updated,
    description: SUCCESS_MESSAGES.product.updated,
    errors: [
      ERRORS.nest.validation,
      ERRORS.product.productNotFound,
      ERRORS.product.productAlreadyExists,
      ERRORS.category.categoryNotFound,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************DELETE*********************/
  DELETE: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.product.deleted,
    description: SUCCESS_MESSAGES.product.deleted,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.product.productIdsNotFound,
    ],
  },

  /********************FIND-ALL*********************/
  FIND_ALL: {
    dashboardPath: 'dashboard',
    mobilePath: 'mobile',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.product.foundAll,
    description: SUCCESS_MESSAGES.product.foundAll,
    errors: [ERRORS.nest.validation, ERRORS.auth.authRequired],
  },

  /********************FIND-ALL-BY-CATEGORIES*********************/
  FIND_ALL_BY_CATEGORIES: {
    dashboardPath: 'dashboard/by-categories',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.product.foundAll,
    description: SUCCESS_MESSAGES.product.foundAll,
    errors: [ERRORS.nest.validation, ERRORS.auth.authRequired],
  },

  /********************FIND-POPULAR*********************/
  FIND_POPULAR: {
    mobilePath: 'mobile/popular',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.product.foundAll,
    description: SUCCESS_MESSAGES.product.foundAll,
    errors: [ERRORS.nest.validation, ERRORS.auth.authRequired],
  },

  /********************FIND-NEW*********************/
  FIND_NEW: {
    mobilePath: 'mobile/new',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.product.foundAll,
    description: SUCCESS_MESSAGES.product.foundAll,
    errors: [ERRORS.nest.validation, ERRORS.auth.authRequired],
  },

  /********************FIND-ONE*********************/
  FIND_ONE: {
    path: ':productId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.product.found,
    description: SUCCESS_MESSAGES.product.found,
    errors: [ERRORS.product.productNotFound, ERRORS.auth.authRequired],
  },

  /********************STATS*********************/
  STATS: {
    dashboardPath: 'dashboard/stats',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.product.stats,
    description: SUCCESS_MESSAGES.product.stats,
    errors: [ERRORS.auth.authRequired, ERRORS.auth.accessDenied],
  },
};
