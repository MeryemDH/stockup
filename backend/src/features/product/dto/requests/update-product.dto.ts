/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { PartialType } from '@nestjs/swagger';
import { CreateProductBodyDto } from './create-product.dto';
/* -------------------------------------------------------------------------- */
/*                              Update Product DTO                            */
/* -------------------------------------------------------------------------- */

export class UpdateProductBodyDto extends PartialType(CreateProductBodyDto) {}
