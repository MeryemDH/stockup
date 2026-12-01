/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                          Create Order Request DTO                          */
/* -------------------------------------------------------------------------- */
export class CreateOrderDto {
  @ApiPropertyOptional({
    example: 'Livrer avant 18h, sonnette en panne.',
    description: 'Note interne visible uniquement par le client et le support',
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  internalNote?: string;
}
