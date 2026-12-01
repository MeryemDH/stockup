import { HttpStatus } from '@nestjs/common';
import { SUCCESS_MESSAGES } from 'src/utils/constants';

export const CALENDAR_ROUTE = {
  BASE: 'calendar',

  GET_EVENTS: {
    path: 'events',
    status: HttpStatus.OK,
    responseMessage: SUCCESS_MESSAGES.calendar.foundAll,
    description: SUCCESS_MESSAGES.calendar.foundAll,
    errors: [],
  },
};
