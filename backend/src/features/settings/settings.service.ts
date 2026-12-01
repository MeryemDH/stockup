/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { UpdateSettingsDto } from './dto/requests/update-settings.dto';
import { SettingsResponseDto } from './dto/responses/settings.dto';

/* -------------------------------------------------------------------------- */
/*                             Settings Service                               */
/* -------------------------------------------------------------------------- */
@Injectable()
export class SettingsService {
  // The singleton row always uses this fixed id
  private static readonly SETTINGS_ID = 'global';

  constructor(private readonly databaseService: DatabaseService) {}

  async getSettings(): Promise<SettingsResponseDto> {
    const settings = await this.databaseService.appSettings.findUnique({
      where: { id: SettingsService.SETTINGS_ID },
    });

    return {
      minOrderAmount: settings?.minOrderAmount ?? null,
      updatedAt: settings?.updatedAt ?? new Date(0),
    };
  }

  async updateSettings(dto: UpdateSettingsDto): Promise<SettingsResponseDto> {
    const settings = await this.databaseService.appSettings.upsert({
      where: { id: SettingsService.SETTINGS_ID },
      create: {
        id: SettingsService.SETTINGS_ID,
        minOrderAmount: dto.minOrderAmount ?? null,
      },
      update: {
        minOrderAmount: dto.minOrderAmount ?? null,
      },
    });

    return {
      minOrderAmount: settings.minOrderAmount,
      updatedAt: settings.updatedAt,
    };
  }
}
