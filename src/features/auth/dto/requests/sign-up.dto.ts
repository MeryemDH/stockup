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
  IsEnum,
  IsUrl,
} from 'class-validator';
import {
  PASSWORD_REGEX,
  VALIDATION_MESSAGES,
  PHONE_NUMBER_REGEX,
  POSTAL_CODE_REGEX,
} from 'src/utils/constants';
import { NotificationChannel } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                              Sign Up Body DTO                              */
/* -------------------------------------------------------------------------- */

export class SignUpBodyDto {
  @ApiProperty({
    example: 'John',
    description: 'Username',
  })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.username.required })
  @IsString()
  username: string;

  @ApiProperty({
    example: "John's Shop",
    description: 'Shop name',
  })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.shopName.required })
  @IsString()
  shopName: string;

  @ApiProperty({
    example: '+1234567890',
    description: 'Phone number',
    pattern: PHONE_NUMBER_REGEX.source,
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.phone.required })
  @Matches(PHONE_NUMBER_REGEX, { message: VALIDATION_MESSAGES.phone.invalid })
  phoneNumber: string;

  @ApiProperty({
    example: '123 Main Street',
    description: 'Street address',
  })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.address.required })
  @IsString()
  address: string;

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

  @ApiProperty({
    example: 'New York',
    description: 'City',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.city.required })
  city: string;
  @ApiProperty({
    example: '1000',
    description: 'Postal code',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.postalCode.required })
  @Matches(POSTAL_CODE_REGEX, {
    message: VALIDATION_MESSAGES.postalCode.invalid,
  })
  postalCode: string;

  @ApiProperty({
    example: 'https://maps.google.com/?q=40.7128,-74.0060',
    description: 'Google Maps URL for the shop location',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.mapsUrl.required })
  @IsUrl({}, { message: VALIDATION_MESSAGES.mapsUrl.invalid })
  mapsUrl: string;
  @ApiProperty({
    example: 'SMS',
    description: 'Notification channel: SMS or WHATSAPP',
    enum: ['SMS', 'WHATSAPP'],
  })
  @IsEnum(['SMS', 'WHATSAPP'], {
    message: 'Notification channel must be either SMS or WHATSAPP',
  })
  @IsNotEmpty({ message: 'Notification channel is required' })
  notificationChannel: NotificationChannel;
}
