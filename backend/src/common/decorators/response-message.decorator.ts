/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { SetMetadata } from '@nestjs/common';

/* ------------------------------------------------------------------------ */
/*                            Response Message decorator                    */
/* ------------------------------------------------------------------------ */

/**
 * Sets a custom response message for the SuccessResponseInterceptor.
 * @param {string} message - Custom response message.
 * @returns {MethodDecorator}
 * @example
 * @ResponseMessage('User registered successfully.')
 * @Post()
 * signup(@Body() signUpBodyDto: SignUpBodyDto) {}
 */

export const RESPONSE_MESSAGE_KEY = 'response_message';
export const ResponseMessage = (message: string) =>
  SetMetadata(RESPONSE_MESSAGE_KEY, message);
