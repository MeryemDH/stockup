import { Controller, Get, Query } from '@nestjs/common';
import { CalendarService } from './calendar.service';
import { CALENDAR_ROUTE } from './constants/calendar.routes';
import { GetCalendarEventsDto } from './dto/requests/get-calendar-events.dto';
import { GetCalendarEventsResponseDto } from './dto/responses/get-calendar-events.dto';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';

@Controller(CALENDAR_ROUTE.BASE)
export class CalendarController {
  constructor(private readonly calendarService: CalendarService) {}

  @Get(CALENDAR_ROUTE.GET_EVENTS.path)
  @ResponseMessage(CALENDAR_ROUTE.GET_EVENTS.responseMessage)
  @SwaggerResponse({
    status: CALENDAR_ROUTE.GET_EVENTS.status,
    description: CALENDAR_ROUTE.GET_EVENTS.description,
    type: GetCalendarEventsResponseDto,
  })
  getEvents(@Query() query: GetCalendarEventsDto) {
    return this.calendarService.getEvents(query);
  }
}
