import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  ValidateIf,
} from 'class-validator';
import { HomeBannerTargetType } from 'src/utils/enums';

export class ValidateHomeBannerDto {
  @ApiPropertyOptional({ example: '2026-07-08T09:00:00.000Z' })
  @ValidateIf((_, value) => value !== undefined && value !== '')
  @IsDateString()
  startAt?: string;

  @ApiPropertyOptional({ example: '2026-07-31T23:59:59.000Z' })
  @ValidateIf((_, value) => value !== undefined && value !== '')
  @IsDateString()
  endAt?: string;

  @ApiPropertyOptional({ enum: HomeBannerTargetType })
  @IsOptional()
  @IsEnum(HomeBannerTargetType)
  targetType?: HomeBannerTargetType;

  @ApiPropertyOptional({ example: 'clxproductid' })
  @ValidateIf(
    (dto: ValidateHomeBannerDto) =>
      dto.targetType !== undefined &&
      dto.targetType !== HomeBannerTargetType.NONE,
  )
  @IsOptional()
  @IsString()
  targetValue?: string;
}
