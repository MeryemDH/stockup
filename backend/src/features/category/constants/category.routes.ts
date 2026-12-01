/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { HttpStatus } from '@nestjs/common';
import { ERRORS, SUCCESS_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                             Category Constants                             */
/* -------------------------------------------------------------------------- */

export const CATEGORY_ROUTE = {
  BASE: 'categories',

  /********************CREATE*********************/
  CREATE: {
    path: '',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.category.created,
    description: SUCCESS_MESSAGES.category.created,
    errors: [
      ERRORS.nest.validation,
      ERRORS.category.categoryNameAlreadyUsed,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
  /********************GET ALL CATEGORY*********************/

  FIND_ALL: {
    dashboardPath: 'dashboard',
    mobilePath: 'mobile',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.category.retrievedAll,
    description: SUCCESS_MESSAGES.category.retrievedAll,
    errors: [],
  },
  /********************GET ONE BY ID *********************/

  FIND_ONE: {
    path: ':categoryId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.category.retrieved,
    description: SUCCESS_MESSAGES.category.retrieved,
    errors: [
      ERRORS.category.categoryNotFound,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.nest.validation,
    ],
  },
  /********************UPDATE BY CATEGORY*********************/

  UPDATE: {
    path: ':categoryId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.category.updated,
    description: SUCCESS_MESSAGES.category.updated,
    errors: [
      ERRORS.nest.validation,
      ERRORS.category.categoryNotFound,
      ERRORS.category.categoryNameAlreadyUsed,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
  /********************DELETE CATEGORY*********************/

  DELETE: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.category.deleted,
    description: SUCCESS_MESSAGES.category.deleted,
    errors: [
      ERRORS.category.categoryNotFound,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.category.categoryIdsNotFound,
    ],
  },

  /********************STATS*********************/
  STATS: {
    dashboardPath: 'dashboard/stats',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.category.stats,
    description: SUCCESS_MESSAGES.category.stats,
    errors: [ERRORS.auth.authRequired, ERRORS.auth.accessDenied],
  },
};
