/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { IsBoolean, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';
import { ApiProperty } from '@nestjs/swagger';
import { VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                        Get All Categories Query DTO                        */
/* -------------------------------------------------------------------------- */

export class GetCategoriesQueryDto extends PaginationQueryDto {
  @ApiProperty({
    required: false,
    description: 'Filter by category name',
  })
  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.category.name.string })
  name?: string;

  @ApiProperty({
    required: false,
    description: 'Search by category name (any language)',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiProperty({ required: false, description: 'Filter by active status' })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean({ message: VALIDATION_MESSAGES.category.isActive.boolean })
  isActive?: boolean;

  @ApiProperty({ required: false, description: 'Filter by popular status' })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean({ message: VALIDATION_MESSAGES.category.isPopular.boolean })
  isPopular?: boolean;

  @ApiProperty({ required: false, description: 'Filter by new status' })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean({ message: VALIDATION_MESSAGES.category.isNew.boolean })
  isNew?: boolean;
}
