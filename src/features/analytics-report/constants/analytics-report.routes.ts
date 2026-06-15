/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { HttpStatus } from '@nestjs/common';

/* -------------------------------------------------------------------------- */
/*                          Analytics Report Routes                           */
/* -------------------------------------------------------------------------- */

export const ANALYTICS_REPORT_ROUTE = {
  BASE: 'reports',

  GENERATE: {
    path: '',
    status: HttpStatus.CREATED,
    responseMessage: 'Analytics report generated successfully',
    description: 'Generate a monthly analytics report with AI recommendations',
    errors: [],
  },

  LIST: {
    path: '',
    status: HttpStatus.OK,
    responseMessage: 'Analytics reports retrieved successfully',
    description: 'List generated analytics reports (paginated)',
    errors: [],
  },

  DELETE: {
    path: ':id',
    status: HttpStatus.OK,
    responseMessage: 'Analytics report deleted successfully',
    description: 'Delete a generated analytics report',
    errors: [],
  },

  GENERATING: {
    path: 'generating',
    status: HttpStatus.OK,
    responseMessage: 'Generating reports retrieved successfully',
    description: 'Returns the list of reports currently being generated',
    errors: [],
  },
};
