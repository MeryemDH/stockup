/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { HttpStatus } from '@nestjs/common';
import { SUCCESS_MESSAGES } from 'src/utils/constants';

/* ************************************************************************** */
/*                                Constants                                 */
/* ************************************************************************** */

export const DASHBOARD_ROUTE = {
  BASE: 'dashboard',

  /********************RECENT_ACTIVITY*********************/
  RECENT_ACTIVITY: {
    path: 'recent-activity',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.recentActivity,
    description: SUCCESS_MESSAGES.dashboard.recentActivity,
    errors: [],
  },

  /********************USER_ACTIVITY*********************/
  USER_ACTIVITY: {
    path: 'user-activity/:userId',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.userActivity,
    description: SUCCESS_MESSAGES.dashboard.userActivity,
    errors: [],
  },

  /********************STOCK_ALERTS*********************/
  STOCK_ALERTS: {
    path: 'stock-alerts',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.dashboard.stockAlerts,
    description: SUCCESS_MESSAGES.dashboard.stockAlerts,
    errors: [],
  },
};
