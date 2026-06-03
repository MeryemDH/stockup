/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { HttpStatus } from '@nestjs/common';
import { SUCCESS_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                           Notifications routes                             */
/* -------------------------------------------------------------------------- */

export const NOTIFICATION_ROUTE = {
  BASE: 'notifications',

  REGISTER_TOKEN: {
    path: 'device-token',
    status: HttpStatus.NO_CONTENT,
    responseMessage: SUCCESS_MESSAGES.notifications.tokenRegistered,
    description: SUCCESS_MESSAGES.notifications.tokenRegistered,
    errors: [],
  },

  REMOVE_TOKEN: {
    path: 'device-token',
    status: HttpStatus.NO_CONTENT,
    responseMessage: SUCCESS_MESSAGES.notifications.tokenRemoved,
    description: SUCCESS_MESSAGES.notifications.tokenRemoved,
    errors: [],
  },

  UPDATE_TOKEN_LANGUAGE: {
    path: 'device-token/:token/language',
    status: HttpStatus.NO_CONTENT,
    responseMessage: SUCCESS_MESSAGES.notifications.tokenLanguageUpdated,
    description: SUCCESS_MESSAGES.notifications.tokenLanguageUpdated,
    errors: [],
  },

  GET_ALL: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.notifications.foundAll,
    description: SUCCESS_MESSAGES.notifications.foundAll,
    errors: [],
  },

  UNREAD_COUNT: {
    path: 'unread-count',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.notifications.unreadCount,
    description: SUCCESS_MESSAGES.notifications.unreadCount,
    errors: [],
  },

  MARK_READ: {
    path: ':id/read',
    status: HttpStatus.NO_CONTENT,
    responseMessage: SUCCESS_MESSAGES.notifications.markedRead,
    description: SUCCESS_MESSAGES.notifications.markedRead,
    errors: [],
  },

  MARK_ALL_READ: {
    path: 'read-all',
    status: HttpStatus.NO_CONTENT,
    responseMessage: SUCCESS_MESSAGES.notifications.markedAllRead,
    description: SUCCESS_MESSAGES.notifications.markedAllRead,
    errors: [],
  },

  DELETE: {
    path: '',
    status: HttpStatus.NO_CONTENT,
    responseMessage: SUCCESS_MESSAGES.notifications.deleted,
    description: SUCCESS_MESSAGES.notifications.deleted,
    errors: [],
  },

  STREAM: {
    path: 'stream',
    status: HttpStatus.OK,
    responseMessage: '',
    description: 'Open SSE stream for real-time notifications (dashboard only)',
    errors: [],
  },
};
