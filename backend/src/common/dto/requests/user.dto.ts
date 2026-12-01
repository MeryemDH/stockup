/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import {
  IsDate,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PASSWORD_REGEX, VALIDATION_MESSAGES } from 'src/utils/constants';
import { AccountStatus, Role } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                              Create User DTO                               */
/* -------------------------------------------------------------------------- */

export class UserDto {
  @ApiProperty({
    example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    description: 'User UUID',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID('4')
  id!: string;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'Email address',
  })
  @IsEmail({}, { message: VALIDATION_MESSAGES.email.invalid })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.email.required })
  email!: string;

  @ApiProperty({ example: 'P@ssw0rd!', description: 'Password (8–50 chars)' })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.password.required })
  @MinLength(8, { message: VALIDATION_MESSAGES.password.minLength })
  @MaxLength(50, { message: VALIDATION_MESSAGES.password.maxLength })
  @Matches(PASSWORD_REGEX, { message: VALIDATION_MESSAGES.password.weak })
  password!: string;

  @ApiProperty({ enum: Role, example: Role.CUSTOMER })
  @IsEnum(Role, { message: VALIDATION_MESSAGES.role.invalid })
  role!: Role;

  @ApiProperty({ enum: AccountStatus, example: AccountStatus.ACTIVE })
  @IsEnum(AccountStatus, { message: VALIDATION_MESSAGES.accountStatus.invalid })
  accountStatus!: AccountStatus;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Creation date',
  })
  @IsDate()
  @Type(() => Date)
  @IsNotEmpty()
  createdAt!: Date;

  @ApiProperty()
  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  updatedAt!: Date;
}
