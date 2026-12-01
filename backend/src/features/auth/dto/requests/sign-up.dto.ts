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
} from 'class-validator';
import {
  PASSWORD_REGEX,
  VALIDATION_MESSAGES,
  PHONE_NUMBER_REGEX,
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
  username!: string;

  @ApiProperty({
    example: "John's Shop",
    description: 'Shop name',
  })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.shopName.required })
  @IsString()
  shopName!: string;

  @ApiProperty({
    example: '+1234567890',
    description: 'Phone number',
    pattern: PHONE_NUMBER_REGEX.source,
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.phone.required })
  @Matches(PHONE_NUMBER_REGEX, { message: VALIDATION_MESSAGES.phone.invalid })
  phoneNumber!: string;

  @ApiProperty({
    example: 'P@ssw0rd!',
    description: 'Password (8–50 chars, uppercase, lowercase, number, special)',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.password.required })
  @MinLength(8, { message: VALIDATION_MESSAGES.password.minLength })
  @MaxLength(50, { message: VALIDATION_MESSAGES.password.maxLength })
  @Matches(PASSWORD_REGEX, { message: VALIDATION_MESSAGES.password.weak })
  password!: string;

  @ApiProperty({
    example: 'SMS',
    description: 'Notification channel: SMS or WHATSAPP',
    enum: ['SMS', 'WHATSAPP'],
  })
  @IsEnum(NotificationChannel, {
    message: 'Notification channel must be either SMS or WHATSAPP',
  })
  @IsNotEmpty({ message: 'Notification channel is required' })
  notificationChannel!: NotificationChannel;
}
