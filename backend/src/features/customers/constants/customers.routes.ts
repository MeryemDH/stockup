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
};
