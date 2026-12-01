/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { PartialType } from '@nestjs/swagger';
import { CreateCategoryBodyDto } from './create-category-body.dto';

/* -------------------------------------------------------------------------- */
/*                           Update Category Body DTO                         */
/* -------------------------------------------------------------------------- */

export class UpdateCategoryBodyDto extends PartialType(CreateCategoryBodyDto) {}
