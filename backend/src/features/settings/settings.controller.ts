/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Controller, Get, Patch, Body } from '@nestjs/common';
import { SettingsService } from './settings.service';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { Role } from 'src/utils/enums';
import { SETTINGS_ROUTE } from './constants/settings.routes';
import { UpdateSettingsDto } from './dto/requests/update-settings.dto';
import { SettingsResponseDto } from './dto/responses/settings.dto';

/* -------------------------------------------------------------------------- */
/*                            Settings Controller                             */
/* -------------------------------------------------------------------------- */
@Controller(SETTINGS_ROUTE.BASE)
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  /*********************************getSettings*********************************** */
  @Get(SETTINGS_ROUTE.GET.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(SETTINGS_ROUTE.GET.responseMessage)
  @SwaggerResponse({ ...SETTINGS_ROUTE.GET, type: SettingsResponseDto })
  getSettings(): Promise<SettingsResponseDto> {
    return this.settingsService.getSettings();
  }

  /*********************************updateSettings*********************************** */
  @Patch(SETTINGS_ROUTE.UPDATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(SETTINGS_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({ ...SETTINGS_ROUTE.UPDATE, type: SettingsResponseDto })
  updateSettings(@Body() dto: UpdateSettingsDto): Promise<SettingsResponseDto> {
    return this.settingsService.updateSettings(dto);
  }
}
