/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { HttpStatus } from '@nestjs/common';

/* -------------------------------------------------------------------------- */
/*                          Analytics Report Routes                           */
/* -------------------------------------------------------------------------- */

export const ANALYTICS_REPORT_ROUTE = {
  BASE: 'analytics-reports',

  GENERATE: {
    path: 'generate',
    status: HttpStatus.CREATED,
    responseMessage: 'Analytics report generated successfully',
    description: 'Generate a monthly analytics report with AI recommendations',
    errors: [],
  },

  LIST: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: 'Analytics reports retrieved successfully',
    description: 'List all generated analytics reports',
    errors: [],
  },
};
