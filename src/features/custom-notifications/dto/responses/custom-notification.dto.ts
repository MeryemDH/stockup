import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CustomNotificationStatus } from '@prisma/client';
import { PageInfoDto } from 'src/common/dto/responses/paginated-response.dto';

export class CustomNotificationDto {
  @ApiProperty() id: string;
  @ApiProperty({ type: Object }) titleI18n: { fr: string; ar: string };
  @ApiProperty({ type: Object }) bodyI18n: { fr: string; ar: string };
  @ApiPropertyOptional({ nullable: true, type: String }) imageUrl: string | null;
  @ApiProperty() scheduledAt: Date;
  @ApiProperty({ enum: CustomNotificationStatus }) status: CustomNotificationStatus;
  @ApiPropertyOptional({ nullable: true }) sentAt: Date | null;
  @ApiProperty() createdById: string;
  @ApiProperty() createdAt: Date;
  @ApiProperty() updatedAt: Date;
}

export class GetCustomNotificationsResponseDto {
  @ApiProperty({ type: PageInfoDto }) pageInfo: PageInfoDto;
  @ApiProperty({ type: [CustomNotificationDto] }) nodes: CustomNotificationDto[];
}
