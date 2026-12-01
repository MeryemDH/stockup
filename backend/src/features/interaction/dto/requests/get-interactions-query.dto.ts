/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';
import { INTERACTION_ACTIONS } from './create-interaction-body.dto';
import type { InteractionAction } from './create-interaction-body.dto';

/* -------------------------------------------------------------------------- */
/*                         Get Interactions Query DTO                          */
/* -------------------------------------------------------------------------- */

export class GetInteractionsQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({
    example: 'clx-product-id',
    description: 'Filter interactions by product ID',
  })
  @IsOptional()
  @IsString()
  productId?: string;

  @ApiPropertyOptional({
    example: 'VIEW',
    enum: INTERACTION_ACTIONS,
    description: 'Filter interactions by action',
  })
  @IsOptional()
  @IsString()
  @IsIn(INTERACTION_ACTIONS)
  action?: InteractionAction;
}
