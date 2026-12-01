/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { CreateInteractionResponseDto } from './create-interaction.dto';

/* -------------------------------------------------------------------------- */
/*                         Get Interactions Response DTO                       */
/* -------------------------------------------------------------------------- */

export class GetInteractionsResponseDto extends PaginatedResponseDto<CreateInteractionResponseDto> {
  @ApiProperty({ type: [CreateInteractionResponseDto] })
  declare nodes: CreateInteractionResponseDto[];
}
