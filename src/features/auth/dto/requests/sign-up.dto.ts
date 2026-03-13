/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import {
  PASSWORD_REGEX,
  VALIDATION_MESSAGES,
  PHONE_NUMBER_REGEX,
} from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                              Sign Up Body DTO                              */
/* -------------------------------------------------------------------------- */

export class SignUpBodyDto {
  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'Email address (unique)',
  })
  @IsEmail({}, { message: VALIDATION_MESSAGES.email.invalid })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.email.required })
  email: string;

  @ApiProperty({
    example: 'P@ssw0rd!',
    description: 'Password (8–50 chars, uppercase, lowercase, number, special)',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.password.required })
  @MinLength(8, { message: VALIDATION_MESSAGES.password.minLength })
  @MaxLength(50, { message: VALIDATION_MESSAGES.password.maxLength })
  @Matches(PASSWORD_REGEX, { message: VALIDATION_MESSAGES.password.weak })
  password: string;

  @ApiPropertyOptional({
    example: 'John',
    description: 'First name',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  firstName?: string | null;

  @ApiPropertyOptional({
    example: 'Doe',
    description: 'Last name',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  lastName?: string | null;

  @ApiPropertyOptional({
    example: '+1234567890',
    description: 'Phone number (E.164 format)',
    pattern: PHONE_NUMBER_REGEX.source,
    nullable: true,
  })
  @IsOptional()
  @IsString()
  @Matches(PHONE_NUMBER_REGEX, { message: VALIDATION_MESSAGES.phone.invalid })
  phoneNumber?: string | null;

  @ApiPropertyOptional({
    example: '123 Main Street',
    description: 'Street address',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  address?: string | null;

  @ApiPropertyOptional({
    example: 'New York',
    description: 'City',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  city?: string | null;

  @ApiPropertyOptional({
    example: 'United States',
    description: 'Country',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  country?: string | null;
}
