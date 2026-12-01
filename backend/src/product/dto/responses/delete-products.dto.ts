/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                         Delete Products Response DTO                       */
/* -------------------------------------------------------------------------- */

export class DeleteProductsResponseDto {
  @ApiProperty({ example: 0, description: 'Number of products deleted' })
  deletedCount: number;
}
