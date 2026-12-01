/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { GetCategoryDetailsResponseDto } from './get-category.dto';

/* -------------------------------------------------------------------------- */
/*                      Get All Categories Response DTO                       */
/* -------------------------------------------------------------------------- */

export class GetCategoriesResponseDto extends PaginatedResponseDto<GetCategoryDetailsResponseDto> {
  @ApiProperty({ type: [GetCategoryDetailsResponseDto] })
  declare nodes: GetCategoryDetailsResponseDto[];
}
