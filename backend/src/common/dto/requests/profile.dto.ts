/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDate,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
} from 'class-validator';
import { VALIDATION_MESSAGES, PHONE_NUMBER_REGEX } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                              Profile DTO                                   */
/* -------------------------------------------------------------------------- */

export class ProfileDto {
  @ApiProperty({
    example: 'clx1a2b3c',
    description: 'Profile unique identifier',
    format: 'uuid',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID('4')
  id: string;

  @ApiProperty({
    example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    description: 'Owner user ID',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID('4')
  userId: string;

  @ApiProperty({ example: 'John', description: 'First name of the user' })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.firstName.required })
  firstName: string;

  @ApiProperty({ example: 'Doe', description: 'Last name of the user' })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.lastName.required })
  lastName: string;

  @ApiPropertyOptional({
    example: '+1234567890',
    description: 'Phone number',
    pattern: PHONE_NUMBER_REGEX.source,
    nullable: true,
  })
  @IsOptional()
  @IsString()
  @Matches(PHONE_NUMBER_REGEX, { message: VALIDATION_MESSAGES.phone.invalid })
  phoneNumber: string | null;

  @ApiPropertyOptional({
    example: '123 Main Street',
    description: 'Street address',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  address: string | null;

  @ApiPropertyOptional({
    example: 'New York',
    description: 'City',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  city: string | null;

  @ApiPropertyOptional({
    example: 'United States',
    description: 'Country',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  country: string | null;

  @ApiProperty()
  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  createdAt: Date;

  @ApiProperty()
  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  updatedAt: Date;
}
