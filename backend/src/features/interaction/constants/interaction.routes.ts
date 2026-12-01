/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { HttpStatus } from '@nestjs/common';
import { ERRORS, SUCCESS_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                            Interaction Routes                              */
/* -------------------------------------------------------------------------- */

export const INTERACTION_ROUTE = {
  BASE: 'interactions',

  CREATE: {
    path: '',
    status: HttpStatus.CREATED,
    responseMessage:
      SUCCESS_MESSAGES.interaction?.created ??
      'Interaction tracked successfully',
    description: 'Track a user interaction with a product',
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.product.productNotFound,
    ],
  },

  FIND_MY: {
    path: 'me',
    status: HttpStatus.OK,
    responseMessage:
      SUCCESS_MESSAGES.interaction?.retrievedAll ??
      'User interactions retrieved successfully',
    description: 'Retrieve current user interactions',
    errors: [
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.nest.validation,
    ],
  },

  DASHBOARD: {
    path: 'dashboard',
    status: HttpStatus.OK,
    responseMessage:
      SUCCESS_MESSAGES.interaction?.retrievedAll ??
      'Interactions analytics retrieved successfully',
    description: 'Retrieve interactions for dashboard analytics',
    errors: [
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.nest.validation,
    ],
  },
};
