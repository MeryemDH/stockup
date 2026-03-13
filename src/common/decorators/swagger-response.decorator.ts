/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { applyDecorators, HttpStatus, Type } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';
import { Error } from 'src/utils/constants';

/* ------------------------------------------------------------------------ */
/*                                 Type                                     */
/* ------------------------------------------------------------------------ */

interface SwaggerResponseOptions<TModel extends Type<unknown>> {
  status?: HttpStatus;
  description: string;
  type: TModel;
  errors?: Error[];
  isArray?: boolean;
}

/* ------------------------------------------------------------------------ */
/*                         Swagger Response decorator                       */
/* ------------------------------------------------------------------------ */

/**
 * Decorator to define a Swagger response.
 *
 * @param {SwaggerResponseOptions<TModel>} options - Swagger response options.
 *
 * @returns {MethodDecorator} - Decorator function.
 *
 * @example
 * SwaggerResponse<UserDto>({
 *   status: HttpStatus.OK,
 *   description: 'User created successfully',
 *   type: UserDto,
 *   errors: [ERRORS.nest.validation, ERRORS.auth.emailIsAlreadyUsed],
 * })
 */
export function SwaggerResponse<TModel extends Type<unknown>>({
  status = HttpStatus.OK,
  description,
  type,
  errors = [],
  isArray = false,
}: SwaggerResponseOptions<TModel>) {
  const errorArray = errors.map((e) => ({
    status: e.status,
    code: e.code,
    message: e.message,
  }));

  return applyDecorators(
    ApiExtraModels(type),

    ApiResponse({
      status,
      description,
      schema: isArray
        ? {
            type: 'array',
            items: {
              $ref: getSchemaPath(type),
            },
          }
        : {
            $ref: getSchemaPath(type),
          },
    }),

    ...(errors.length > 0
      ? [
          ApiResponse({
            status: '4XX' as unknown as number,
            description: 'Possible client errors',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      status: { type: 'number', example: 400 },
                      code: { type: 'number', example: 1003 },
                      message: { type: 'string', example: 'Validation error' },
                    },
                  },
                },
                example: errorArray,
              },
            },
          }),
        ]
      : []),
  );
}
