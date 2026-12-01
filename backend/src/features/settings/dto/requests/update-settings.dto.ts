/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, Min } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                          Update Settings Request DTO                       */
/* -------------------------------------------------------------------------- */
export class UpdateSettingsDto {
  @ApiPropertyOptional({
    example: 500,
    description:
      'Montant minimum (en DZD) requis pour passer une commande. Mettre à null pour désactiver.',
    minimum: 0,
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minOrderAmount?: number | null;
}
