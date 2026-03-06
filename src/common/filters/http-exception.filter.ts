/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { REFRESH_TOKEN_COOKIE_CLEAR_OPTIONS } from 'src/config/cookie.config';
import { AUTH_ROUTE, ERRORS } from 'src/utils/constants';

/* ------------------------------------------------------------------------ */
/*                       Http Exception Filter                              */
/* ------------------------------------------------------------------------ */

/**
 * Global exception filter that catches all unhandled exceptions and transforms
 * them into a standardized JSON error response.
 *
 * Responsibilities:
 * - Normalize HTTP and unexpected exceptions into a consistent error shape.
 * - Clear auth cookies on 401 / 403 to prevent stale credential loops.
 * - Expose stack traces in development only.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);
  private readonly isDev = process.env.NODE_ENV !== 'production';

  /**
   * Resolve an exception into an object with status code, code, message and optional errors.
   *
   * If the exception is an instance of HttpException, it will be resolved into an object with status code,
   *  code, message and optional errors.
   * Otherwise, it will be resolved into an object with status code set to HttpStatus.INTERNAL_SERVER_ERROR,
   * code set to ERRORS.nest.unexpectedError.code and message set to ERRORS.nest.unexpectedError.message.
   *
   * @param {unknown} exception - The exception to be resolved.
   *
   * @returns {{ statusCode: number, code: number, message: string, errors?: string[] }}
   */
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const { statusCode, code, message, errors } = this.resolve(exception);

    this.logger.error(
      `${request.method} ${request.url} → ${statusCode} [${code}]`,
      this.isDev ? (exception as Error)?.stack : undefined,
    );

    this.clearAuthCookiesIfNeeded(response, statusCode);
    response.status(statusCode).json({
      success: false,
      error: {
        status: statusCode,
        code,
        message,
        ...(errors && { errors }),
        timestamp: new Date().toISOString(),
        path: request.url,
        ...(this.isDev && { stack: (exception as Error)?.stack }),
      },
    });
  }

  /**
   * Clears the auth cookies if the status code is one of the AUTH_ERROR_STATUSES.
   * This is done to prevent stale credential loops.
   * @param response - The response object to clear the auth cookies from.
   * @param statusCode - The status code of the response.
   */
  private clearAuthCookiesIfNeeded(
    response: Response,
    statusCode: number,
  ): void {
    const AUTH_ERROR_STATUSES = [HttpStatus.UNAUTHORIZED, HttpStatus.FORBIDDEN];

    if (AUTH_ERROR_STATUSES.includes(statusCode)) {
      response.clearCookie(
        AUTH_ROUTE.AUTH_COOKIES.REFRESH_TOKEN,
        REFRESH_TOKEN_COOKIE_CLEAR_OPTIONS,
      );
    }
  }
  /**
   * Maps an exception to a normalized `ResolvedError` object.
   *
   * - `HttpException`          → preserves status code, code and message.
   * - Validation errors        → flattens the `message` array into `errors`.
   * - Everything else          → falls back to 500 / INTERNAL_SERVER_ERROR.
   * @param exception - The exception to be resolved.
   * @returns ResolvedError object with status code, code, message and optional errors.
   */
  private resolve(exception: unknown): {
    statusCode: number;
    code: number;
    message: string;
    errors?: string[];
  } {
    if (exception instanceof HttpException) {
      const statusCode = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      const res = exceptionResponse as Record<string, unknown>;

      if (Array.isArray(res.message)) {
        return {
          statusCode,
          code: ERRORS.nest.validation.code,
          message: ERRORS.nest.validation.message,
          errors: res.message as string[],
        };
      }

      return {
        statusCode,
        code: (res.code as number) ?? statusCode,
        message: (res.message as string) ?? 'Error',
      };
    }

    this.logger.error(
      'Unhandled exception',
      exception instanceof Error ? exception.stack : undefined,
    );

    return {
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      code: ERRORS.nest.unexpectedError.code,
      message: ERRORS.nest.unexpectedError.message,
    };
  }
}
