/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { HttpStatus } from '@nestjs/common';
import { ERRORS } from 'src/utils/constants/error-message.constant';
import { SUCCESS_MESSAGES } from 'src/utils/constants/success-message.constant';

/* ************************************************************************ */
/*                                Constants                                 */
/* ************************************************************************ */
export const ANALYTICS_ROUTE = {
  BASE: 'admin/analytics',

  /********************OVERVIEW*********************/
  OVERVIEW: {
    path: 'overview',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.overview,
    description: SUCCESS_MESSAGES.analytics.overview,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************TOP_VIEWED_PRODUCTS*********************/
  TOP_VIEWED_PRODUCTS: {
    path: 'top-viewed-products',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.topViewedProducts,
    description: SUCCESS_MESSAGES.analytics.topViewedProducts,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************TOP_CATEGORIES*********************/
  TOP_CATEGORIES: {
    path: 'top-categories',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.topCategories,
    description: SUCCESS_MESSAGES.analytics.topCategories,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************CONVERSION_FUNNEL*********************/
  CONVERSION_FUNNEL: {
    path: 'conversion-funnel',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.conversionFunnel,
    description: SUCCESS_MESSAGES.analytics.conversionFunnel,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************RUSH_HOURS*********************/
  RUSH_HOURS: {
    path: 'rush-hours',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.rushHours,
    description: SUCCESS_MESSAGES.analytics.rushHours,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
};