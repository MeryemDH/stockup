/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';
import { PHONE_NUMBER_REGEX, VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------*/
/*                     Forgot Password Mobile Request DTO                   */
/* ------------------------------------------------------------------------ */
export class MobileForgotPasswordDto {
  @ApiProperty({ example: '+21612345678' })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.phone.required })
  @Matches(PHONE_NUMBER_REGEX, { message: VALIDATION_MESSAGES.phone.invalid })
  phoneNumber!: string;
}
