/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants';
import { SUCCESS_MESSAGES } from 'src/utils/constants';

/* ------------------------------------------------------------------------ */
/*                      Internal Users Constants                             */
/* ------------------------------------------------------------------------ */

export const INTERNAL_USERS_ROUTE = {
  BASE: 'internal-users',

  /********************CREATE*********************/
  CREATE: {
    path: '',
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.internalUsers.created,
    description: SUCCESS_MESSAGES.internalUsers.created,
    errors: [
      ERRORS.nest.validation,
      ERRORS.internalUsers.userAlreadyExists,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************UPDATE*********************/
  UPDATE: {
    path: ':internalUserId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.internalUsers.updated,
    description: SUCCESS_MESSAGES.internalUsers.updated,

    errors: [
      ERRORS.nest.validation,
      ERRORS.user.userNotFound,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************DELETE*********************/
  DELETE: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.internalUsers.deleted,
    description: SUCCESS_MESSAGES.internalUsers.deleted,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.internalUsers.userIdsNotFound,
      ERRORS.internalUsers.cannotModifyAdmin,
    ],
  },

  /********************FIND-ALL*********************/
  FIND_ALL: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.internalUsers.foundAll,
    description: SUCCESS_MESSAGES.internalUsers.foundAll,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.emailIsAlreadyUsed,
    ],
  },

  /********************FIND-ONE*********************/
  FIND_ONE: {
    path: ':internalUserId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.internalUsers.found,
    description: SUCCESS_MESSAGES.internalUsers.found,
    errors: [ERRORS.user.userNotFound, ERRORS.auth.authRequired],
  },

  /********************UPDATE-CREDENTIALS*********************/
  UPDATE_CREDENTIALS: {
    path: 'update-credentials',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.internalUsers.credentialsUpdated,
    description: SUCCESS_MESSAGES.internalUsers.credentialsUpdated,
    errors: [
      ERRORS.nest.validation,
      ERRORS.user.userNotFound,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************FIND-ALL*********************/
  FIND_ALL_CUSTOMERS: {
    path: '/customers',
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
  FIND_ONE_CUSTOMERS: {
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

  /********************STATS*********************/
  STATS: {
    path: 'stats',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.internalUsers.stats,
    description: SUCCESS_MESSAGES.internalUsers.stats,
    errors: [ERRORS.auth.authRequired, ERRORS.auth.accessDenied],
  },
};
