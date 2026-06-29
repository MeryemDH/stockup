/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import {
  IsEmail,
  IsEnum,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Role } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';
import { VALIDATION_MESSAGES } from 'src/utils/constants';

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
  password!: string;

  @ApiProperty({ enum: ['ADMIN', 'SUPPORT'] })
  @IsEnum([Role.ADMIN, Role.SUPPORT])
  role!: Role;
}
