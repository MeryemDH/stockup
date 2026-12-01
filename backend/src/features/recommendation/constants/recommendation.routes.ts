/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { HttpStatus } from '@nestjs/common';
import { ERRORS, SUCCESS_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                          Recommendation Routes                             */
/* -------------------------------------------------------------------------- */

export const RECOMMENDATION_ROUTE = {
  BASE: 'recommendations',

  FIND_MY: {
    path: 'me',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.recommendation.retrievedAll,
    description: 'Retrieve personalized recommendations for the current user',
    errors: [
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.nest.validation,
    ],
  },
  FIND_BY_PRODUCT: {
    path: 'products/:productId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.recommendation.retrievedAll,
    description: 'Retrieve item-based recommendations for a specific product',
    errors: [ERRORS.auth.authRequired, ERRORS.nest.validation],
  },
  DASHBOARD: {
    path: 'dashboard',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.recommendation.dashboardRetrieved,
    description:
      'Retrieve all recommendations across all users for dashboard analytics',
    errors: [
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.nest.validation,
    ],
  },
  FIND_MY_SECTIONS: {
    path: 'me/sections',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.recommendation.retrievedAll,
    description: 'Retrieve personalized recommendations grouped by section',
    errors: [
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
      ERRORS.nest.validation,
    ],
  },
};
