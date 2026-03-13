/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { OmitType } from '@nestjs/swagger';
import { CreateProductResponseDto } from './create-product.dto';

/* -------------------------------------------------------------------------- */
/*                         Get Product Response DTO                           */
/* -------------------------------------------------------------------------- */

export class GetProductDetailsResponseDto extends OmitType(
  CreateProductResponseDto,
  ['deletedById', 'deletedAt'],
) {}
