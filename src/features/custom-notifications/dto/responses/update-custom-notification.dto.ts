import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';
import { CustomNotificationStatus } from 'src/utils/enums';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CustomNotificationDto {
  @ApiProperty() id: string;
  @ApiProperty({ type: LocalizedTextDto }) titleI18n: LocalizedTextDto;
  @ApiProperty({ type: LocalizedTextDto }) bodyI18n: LocalizedTextDto;
  @ApiPropertyOptional({ nullable: true, type: String }) imageUrl:
    | string
    | null;
  @ApiProperty() scheduledAt: Date;
  @ApiProperty({ enum: CustomNotificationStatus })
  status: CustomNotificationStatus;
  @ApiPropertyOptional({ nullable: true }) sentAt: Date | null;
  @ApiProperty() createdById: string;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;
}
