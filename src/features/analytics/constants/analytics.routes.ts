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
  BASE: 'analytics',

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
  /********************ACTIVE_USERS_SESSIONS*********************/
  ACTIVE_USERS_SESSIONS: {
    path: 'active-users-sessions',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.activeUsersSessions,
    description: SUCCESS_MESSAGES.analytics.activeUsersSessions,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************TOP_ADDED_TO_CART_PRODUCTS*********************/
  TOP_ADDED_TO_CART_PRODUCTS: {
    path: 'top-added-to-cart-products',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.topAddedToCartProducts,
    description: SUCCESS_MESSAGES.analytics.topAddedToCartProducts,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************TOP_PURCHASED_PRODUCTS*********************/
  TOP_PURCHASED_PRODUCTS: {
    path: 'top-purchased-products',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.topPurchasedProducts,
    description: SUCCESS_MESSAGES.analytics.topPurchasedProducts,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************VIEWED_NOT_PURCHASED_PRODUCTS*********************/
  VIEWED_NOT_PURCHASED_PRODUCTS: {
    path: 'viewed-not-purchased-products',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.viewedNotPurchasedProducts,
    description: SUCCESS_MESSAGES.analytics.viewedNotPurchasedProducts,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************TOP_SEARCH_TERMS*********************/
  TOP_SEARCH_TERMS: {
    path: 'top-search-terms',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.topSearchTerms,
    description: SUCCESS_MESSAGES.analytics.topSearchTerms,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************ZERO_RESULT_SEARCHES*********************/
  ZERO_RESULT_SEARCHES: {
    path: 'zero-result-searches',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.zeroResultSearches,
    description: SUCCESS_MESSAGES.analytics.zeroResultSearches,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
  /********************SUMMARY*********************/
  SUMMARY: {
    path: 'summary',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.summary,
    description: SUCCESS_MESSAGES.analytics.summary,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },

  /********************DEVICE_BREAKDOWN*********************/
  DEVICE_BREAKDOWN: {
    path: 'device-breakdown',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.analytics.deviceBreakdown,
    description: SUCCESS_MESSAGES.analytics.deviceBreakdown,
    errors: [
      ERRORS.nest.validation,
      ERRORS.auth.authRequired,
      ERRORS.auth.accessDenied,
    ],
  },
};
