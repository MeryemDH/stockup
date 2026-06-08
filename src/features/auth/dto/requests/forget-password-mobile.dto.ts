/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';
import { PHONE_NUMBER_REGEX, VALIDATION_MESSAGES } from 'src/utils/constants';
import { NotificationChannel } from 'src/utils/enums';

/* -------------------------------------------------------------------------*/
/*                     Forgot Password Mobile Request DTO                   */
/* ------------------------------------------------------------------------ */
export class MobileForgotPasswordDto {
  @ApiProperty({ example: '+21612345678' })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.phone.required })
  @Matches(PHONE_NUMBER_REGEX, { message: VALIDATION_MESSAGES.phone.invalid })
  phoneNumber!: string;

  @ApiProperty({
    example: 'SMS',
    enum: NotificationChannel,
  })
  @IsEnum(NotificationChannel)
  @IsOptional()
  notificationChannel?: NotificationChannel;
}
