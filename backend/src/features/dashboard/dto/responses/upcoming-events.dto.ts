/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                          Upcoming Event Item DTO                           */
/* -------------------------------------------------------------------------- */
export class UpcomingEventItemDto {
  @ApiProperty() id!: string;

  @ApiProperty({ enum: ['NOTIFICATION', 'PROMOTION'] })
  type!: 'NOTIFICATION' | 'PROMOTION';

  @ApiProperty() title!: string;

  @ApiProperty() startsAt!: Date;
}

/* -------------------------------------------------------------------------- */
/*                         Upcoming Events Response DTO                       */
/* -------------------------------------------------------------------------- */
export class UpcomingEventsResponseDto {
  @ApiProperty({ type: [UpcomingEventItemDto] }) items!: UpcomingEventItemDto[];
}
