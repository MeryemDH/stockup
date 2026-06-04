/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                         Delete Products Response DTO                       */
/* -------------------------------------------------------------------------- */

export class DeleteProductsResponseDto {
  @ApiProperty({ type: Number })
  deletedCount!: number;

  @ApiProperty({ type: Number })
  archivedCount!: number;
}
