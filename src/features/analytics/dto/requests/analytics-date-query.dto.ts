import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, Matches } from 'class-validator';

export class AnalyticsDateQueryDto {
  @ApiPropertyOptional({
    description: 'Date filter in YYYYMMDD format',
    example: '20260607',
  })
  @IsOptional()
  @IsString()
  @Matches(/^\d{8}$/, { message: 'date must be in YYYYMMDD format' })
  date?: string;
}
