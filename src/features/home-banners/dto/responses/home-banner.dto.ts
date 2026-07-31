import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { HomeBannerTargetType } from 'src/utils/enums';

export class HomeBannerDto {
  @ApiProperty() id!: string;
  @ApiProperty() title!: string;
  @ApiProperty() imageUrl!: string;
  @ApiPropertyOptional({ nullable: true }) imagePublicId!: string | null;
  @ApiProperty() isActive!: boolean;
  @ApiProperty() displayOrder!: number;
  @ApiPropertyOptional({ nullable: true }) startAt!: Date | null;
  @ApiPropertyOptional({ nullable: true }) endAt!: Date | null;
  @ApiProperty({ enum: HomeBannerTargetType })
  targetType!: HomeBannerTargetType;
  @ApiPropertyOptional({ nullable: true }) targetValue!: string | null;
  @ApiProperty() createdAt!: Date;
  @ApiProperty() updatedAt!: Date;
}
