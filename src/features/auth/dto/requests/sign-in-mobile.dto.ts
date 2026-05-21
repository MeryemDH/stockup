/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import {
  PASSWORD_REGEX,
  PHONE_NUMBER_REGEX,
  VALIDATION_MESSAGES,
} from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                            Mobile Sign-In Body DTO                         */
/* -------------------------------------------------------------------------- */
export class MobileSignInBodyDto {
  @ApiProperty({ example: '+21612345678' })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.phone.required })
  @Matches(PHONE_NUMBER_REGEX, { message: VALIDATION_MESSAGES.phone.invalid })
  phoneNumber!: string;

  @ApiProperty({ example: 'P@ssw0rd!', description: 'Password (8–50 chars)' })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.password.required })
  @MinLength(8, { message: VALIDATION_MESSAGES.password.minLength })
  @MaxLength(50, { message: VALIDATION_MESSAGES.password.maxLength })
  @Matches(PASSWORD_REGEX, { message: VALIDATION_MESSAGES.password.weak })
  password!: string;
}
