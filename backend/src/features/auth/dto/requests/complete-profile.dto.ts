/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches, IsUrl } from 'class-validator';
import { VALIDATION_MESSAGES, POSTAL_CODE_REGEX } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                            Complete Profile DTO                              */
/* -------------------------------------------------------------------------- */

export class CompleteProfileBodyDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiJ9...',
    description: 'Verification token received after sign-up',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.verificationToken.required })
  verificationToken!: string;

  @ApiProperty({
    example: '123 Main Street',
    description: 'Street address',
  })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.address.required })
  @IsString()
  address?: string;

  @ApiProperty({
    example: 'New York',
    description: 'City',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.city.required })
  city?: string;

  @ApiProperty({
    example: '1000',
    description: 'Postal code',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.postalCode.required })
  @Matches(POSTAL_CODE_REGEX, {
    message: VALIDATION_MESSAGES.postalCode.invalid,
  })
  postalCode?: string;

  @ApiProperty({
    example: 'https://maps.google.com/?q=40.7128,-74.0060',
    description: 'Google Maps URL for the shop location',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.mapsUrl.required })
  @IsUrl({}, { message: VALIDATION_MESSAGES.mapsUrl.invalid })
  mapsUrl?: string;
}
