/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                            Settings Response DTO                           */
/* -------------------------------------------------------------------------- */
export class SettingsResponseDto {
  @ApiPropertyOptional({
    example: 500,
    nullable: true,
    description: 'Montant minimum par commande (null = pas de minimum)',
  })
  minOrderAmount!: number | null;

  @ApiProperty()
  updatedAt!: Date;
}
