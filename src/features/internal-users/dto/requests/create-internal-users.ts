/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator';
import { Role } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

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
  @MinLength(8)
  password!: string;

  @ApiProperty({ enum: ['ADMIN', 'SUPPORT'] })
  @IsEnum([Role.ADMIN, Role.SUPPORT])
  role!: Role;
}
