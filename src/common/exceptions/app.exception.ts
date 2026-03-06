/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { HttpException } from '@nestjs/common';
import { Error } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                                 App Exception                               */
/* -------------------------------------------------------------------------- */

/**
 * AppException extends HttpException from @nestjs/common.
 * Creates a new instance with an optional detail message.
 * Constructor sets status, code, and message from Error object and detail.
 * Calls super with error response and status.
 */
export class AppException extends HttpException {
  /**
   * Creates a new instance of the AppException class.
   * @param {Error} error - Error .
   * @param {string} [detail] - Optional detail message to be included in the error response.
   */
  constructor(error: Error, detail?: string) {
    super(
      {
        status: error.status,
        code: error.code,
        message: detail ?? error.message,
      },
      error.status,
    );
  }
}
