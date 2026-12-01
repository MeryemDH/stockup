/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { SUCCESS_MESSAGES } from 'src/utils/constants/success-message.constant';

/* ************************************************************************ */
/*                                Constants                                 */
/* ************************************************************************ */
export const Favorite_ROUTE = {
  BASE: 'favorite',

  /********************ADD*********************/
  ADD: {
    path: ':productId',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.Favorite.added,
    description: SUCCESS_MESSAGES.Favorite.added,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.favorite.productNotFound,
    ],
  },

  /********************REMOVE*********************/
  REMOVE: {
    path: ':productId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.Favorite.removed,
    description: SUCCESS_MESSAGES.Favorite.removed,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************FIND_ALL_MOBILE*********************/
  FIND_ALL_MOBILE: {
    path: 'mobile',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.Favorite.findAll,
    description: SUCCESS_MESSAGES.Favorite.findAll,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************FIND_IDS*********************/
  FIND_IDS: {
    path: 'ids',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.Favorite.findIds,
    description: SUCCESS_MESSAGES.Favorite.findIds,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
};
