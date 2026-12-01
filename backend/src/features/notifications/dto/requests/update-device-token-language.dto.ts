import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { LanguageCode } from 'src/utils/enums';

export class UpdateDeviceTokenLanguageDto {
  @ApiProperty({ enum: LanguageCode })
  @IsEnum(LanguageCode)
  language!: LanguageCode;
}
