/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { HttpStatus } from '@nestjs/common';
import { ERRORS, SUCCESS_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                             Category Constants                             */
/* -------------------------------------------------------------------------- */

export const CATEGORY_ROUTE = {
  BASE: 'category',
  /********************ADD CATEGORY*********************/

  CREATE: {
    path: 'add',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.category.created,
    description: SUCCESS_MESSAGES.category.created,
    errors: [
      ERRORS.nest.validation,
      ERRORS.category.categoryNameAlreadyUsed,
    ],
  },
  /********************GET ALL CATEGORY*********************/

  FIND_ALL: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.category.retrievedAll,
    description: SUCCESS_MESSAGES.category.retrievedAll,
    errors: [],
  },
  /********************GET ONE BY ID *********************/

  FIND_ONE: {
    path: ':id',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.category.retrieved,
    description: SUCCESS_MESSAGES.category.retrieved,
    errors: [ERRORS.category.categoryNotFound],
  },
  /********************UPDATE BY CATEGORY*********************/

  UPDATE: {
    path: ':id',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.category.updated,
    description: SUCCESS_MESSAGES.category.updated,
    errors: [
      ERRORS.nest.validation,
      ERRORS.category.categoryNotFound,
      ERRORS.category.categoryNameAlreadyUsed,
    ],
  },
  /********************DELETE CATEGORY*********************/

  DELETE: {
    path: ':id',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.category.deleted,
    description: SUCCESS_MESSAGES.category.deleted,
    errors: [ERRORS.category.categoryNotFound],
  },
} as const;