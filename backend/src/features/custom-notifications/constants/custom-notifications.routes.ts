import { HttpStatus } from '@nestjs/common';
import { SUCCESS_MESSAGES } from 'src/utils/constants';

export const CUSTOM_NOTIFICATIONS_ROUTE = {
  BASE: 'custom-notifications',

  CREATE: {
    status: HttpStatus.CREATED,
    responseMessage: SUCCESS_MESSAGES.customNotifications.created,
    description: SUCCESS_MESSAGES.customNotifications.created,
    errors: [],
  },
  FIND_ALL: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.customNotifications.foundAll,
    description: SUCCESS_MESSAGES.customNotifications.foundAll,
    errors: [],
  },
  UPDATE: {
    path: ':id',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.customNotifications.updated,
    description: SUCCESS_MESSAGES.customNotifications.updated,
    errors: [],
  },
  DELETE: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.customNotifications.deleted,
    description: SUCCESS_MESSAGES.customNotifications.deleted,
    errors: [],
  },

  STATS: {
    path: 'stats',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.customNotifications.stats,
    description: SUCCESS_MESSAGES.customNotifications.stats,
    errors: [],
  },
};
