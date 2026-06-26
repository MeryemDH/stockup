/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { RESPONSE_MESSAGE_KEY } from '../decorators/response-message.decorator';
import { ApiSuccessResponse } from 'src/utils/interfaces/success-response.interface';

/* ------------------------------------------------------------------------ */
/*                       Success Response Interceptor                       */
/* ------------------------------------------------------------------------ */

@Injectable()
export class SuccessResponseInterceptor<T> implements NestInterceptor<
  T,
  ApiSuccessResponse<T>
> {
  constructor(private readonly reflector: Reflector) {}
  /**
   * Intercept the response and add success flag, status code, message, data and timestamp.
   *
   * @param {ExecutionContext} context - The execution context of the request.
   * @param {CallHandler} next - The next handler in the chain.
   * @returns {Observable<ApiSuccessResponse<T>>} - The response with the added information.
   */
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiSuccessResponse<T>> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest();
    const response = ctx.getResponse();

    // Don't wrap Prometheus metrics
    if (request.path.endsWith('/metrics')) {
      return next.handle();
    }

    const customMessage = this.reflector.getAllAndOverride<string>(
      RESPONSE_MESSAGE_KEY,
      [context.getHandler(), context.getClass()],
    );

    return next.handle().pipe(
      map((data) => ({
        success: true,
        statusCode: response.statusCode,
        message: customMessage ?? 'Success',
        data,
        timestamp: new Date().toISOString(),
      })),
    );
  }
}
