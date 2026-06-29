/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import {
  IsEmail,
  IsEnum,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Role } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';
import { PASSWORD_REGEX, VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                         Create Internal User DTO                         */
/* -------------------------------------------------------------------------- */
export class CreateInternalUserDto {
  @ApiProperty({})
  @IsString()
  @MinLength(3)
  username!: string;

  @ApiProperty({})
  @IsEmail()
  email!: string;

  @ApiProperty({})
  @IsString()
  @MinLength(6, { message: VALIDATION_MESSAGES.password.minLength })
  @MaxLength(50, { message: VALIDATION_MESSAGES.password.maxLength })
  @Matches(PASSWORD_REGEX, { message: VALIDATION_MESSAGES.password.weak })
  password!: string;

  @ApiProperty({ enum: ['ADMIN', 'SUPPORT'] })
  @IsEnum([Role.ADMIN, Role.SUPPORT])
  role!: Role;
}
