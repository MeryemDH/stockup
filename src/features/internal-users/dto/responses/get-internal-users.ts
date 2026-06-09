/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { CreateInternalUserResponseDto } from './create-internal-uses';

/* -------------------------------------------------------------------------- */
/*                         Get Internal Users Response DTO                         */
/* -------------------------------------------------------------------------- */
export class GetInternalUsersResponseDto extends PaginatedResponseDto<CreateInternalUserResponseDto> {
  @ApiProperty({ type: [CreateInternalUserResponseDto] })
  declare nodes: CreateInternalUserResponseDto[];
}
