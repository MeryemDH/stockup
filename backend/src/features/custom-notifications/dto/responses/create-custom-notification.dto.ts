import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CustomNotificationStatus } from '@prisma/client';

export class CreateCustomNotificationResponseDto {
  @ApiProperty() id!: string;
  @ApiProperty() titleKeyId!: string;
  @ApiPropertyOptional({ nullable: true, type: String }) bodyKeyId!:
    | string
    | null;
  @ApiPropertyOptional({ nullable: true, type: String }) imageUrl!:
    | string
    | null;
  @ApiProperty() scheduledAt!: Date;
  @ApiProperty({ enum: CustomNotificationStatus })
  status!: CustomNotificationStatus;
  @ApiProperty() createdById!: string;
  @ApiProperty() createdAt!: Date;
  @ApiProperty() updatedAt!: Date;
}
