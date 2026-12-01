import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  CustomNotificationStatus,
  DiscountStatus,
  DiscountType,
  OrderStatus,
} from 'src/utils/enums';

export class CalendarDiscountDto {
  @ApiProperty() id!: string;
  @ApiProperty() name!: string;
  @ApiProperty() startDate!: Date;
  @ApiProperty() endDate!: Date;
  @ApiProperty({ enum: DiscountStatus }) status!: DiscountStatus;
  @ApiProperty({ enum: DiscountType }) discountType!: DiscountType;
  @ApiProperty({ type: Number }) discountValue!: number;
}

export class CalendarOrderDto {
  @ApiProperty() id!: string;
  @ApiProperty() orderNumber!: string;
  @ApiProperty({ enum: OrderStatus }) status!: OrderStatus;
  @ApiProperty() createdAt!: Date;
  @ApiProperty() customerName!: string;
  @ApiProperty() phoneNumber!: string;
  @ApiPropertyOptional({ nullable: true }) shopName!: string | null;
  @ApiPropertyOptional({ nullable: true }) address!: string | null;
  @ApiPropertyOptional({ nullable: true }) city!: string | null;
  @ApiPropertyOptional({ nullable: true }) postalCode!: string | null;
  @ApiPropertyOptional({ nullable: true }) mapsUrl!: string | null;
}

export class CalendarNotificationDto {
  @ApiProperty() id!: string;
  @ApiProperty() title!: string;
  @ApiProperty() scheduledAt!: Date;
  @ApiProperty({ enum: CustomNotificationStatus })
  status!: CustomNotificationStatus;
}

export class CalendarEventsDataDto {
  @ApiProperty({ type: [CalendarDiscountDto] })
  discounts!: CalendarDiscountDto[];
  @ApiProperty({ type: [CalendarOrderDto] }) orders!: CalendarOrderDto[];
  @ApiProperty({ type: [CalendarNotificationDto] })
  customNotifications!: CalendarNotificationDto[];
}

export class GetCalendarEventsResponseDto {
  @ApiProperty({ type: CalendarEventsDataDto }) data!: CalendarEventsDataDto;
}
