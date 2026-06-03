/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { DevicePlatform } from '@prisma/client';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { LanguageCode } from 'src/utils/enums';

/* -------------------------------------------------------------------------*/
/*                     Register Device Token Request DTO                   */
/* ------------------------------------------------------------------------ */
export class RegisterDeviceTokenDto {
  @ApiProperty({ enum: DevicePlatform })
  @IsEnum(DevicePlatform)
  platform!: DevicePlatform;

  @ApiProperty({ example: 'fcm-token-abc123' })
  @IsString()
  @IsNotEmpty()
  token!: string;

  @ApiProperty({
    enum: LanguageCode,
    required: false,
    default: LanguageCode.FR,
  })
  @IsEnum(LanguageCode)
  @IsOptional()
  language?: LanguageCode;
}
