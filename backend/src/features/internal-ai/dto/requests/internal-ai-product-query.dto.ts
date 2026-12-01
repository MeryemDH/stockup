import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class InternalAiProductQueryDto {
  @ApiPropertyOptional({ example: 'client-id' })
  @IsOptional()
  @IsString()
  clientId?: string;
}

export class InternalAiAvailabilityQueryDto extends InternalAiProductQueryDto {
  @ApiPropertyOptional({ example: 2, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  requestedQuantity?: number;
}
