/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { NotificationType } from '@prisma/client';

/* -------------------------------------------------------------------------- */
/*                         Notification DTO                         */
/* -------------------------------------------------------------------------- */
export class NotificationDto {
  @ApiProperty() id!: string;
  @ApiProperty({ enum: NotificationType }) type!: NotificationType;
  @ApiProperty() title!: string;
  @ApiProperty() body!: string;
  @ApiProperty({ nullable: true, type: Object }) data!: Record<
    string,
    unknown
  > | null;
  @ApiProperty() isRead!: boolean;
  @ApiProperty({ nullable: true }) readAt!: Date | null;
  @ApiProperty() createdAt!: Date;
}

/* -------------------------------------------------------------------------- */
/*                         Unread Count DTO                         */
/* -------------------------------------------------------------------------- */

export class UnreadCountDto {
  @ApiProperty() count!: number;
}
