import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Min,
  ValidateIf,
} from 'class-validator';
import { Type } from 'class-transformer';
import { HomeBannerTargetType } from 'src/utils/enums';

export class CreateHomeBannerDto {
  @ApiProperty({ example: 'Summer homepage promo' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({
    example: 'https://res.cloudinary.com/demo/image/upload/banner.jpg',
  })
  @IsUrl()
  imageUrl!: string;

  @ApiPropertyOptional({ example: 'home-banners/abc123' })
  @IsOptional()
  @IsString()
  imagePublicId?: string;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ default: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  displayOrder?: number;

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
    (dto: CreateHomeBannerDto) => dto.targetType !== HomeBannerTargetType.NONE,
  )
  @IsOptional()
  @IsString()
  targetValue?: string;
}
