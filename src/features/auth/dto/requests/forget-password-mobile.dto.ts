/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';
import { PHONE_NUMBER_REGEX } from 'src/utils/constants';

/* -------------------------------------------------------------------------*/
/*                     Forgot Password Mobile Request DTO                   */
/* ------------------------------------------------------------------------ */
export class MobileForgotPasswordDto {
  @ApiProperty({ example: '+21612345678' })
  @IsString()
  @IsNotEmpty()
  @Matches(PHONE_NUMBER_REGEX, { message: 'Invalid phone number format' })
  phoneNumber: string;
}
