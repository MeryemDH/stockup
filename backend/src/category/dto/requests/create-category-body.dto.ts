/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                           Create Category Body DTO                         */
/* -------------------------------------------------------------------------- */

export class CreateCategoryBodyDto {
  @ApiProperty({
    example: 'Beverages',
    description: 'Category name',
  })
  @IsString({ message: VALIDATION_MESSAGES.category.name.string })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.category.name.required })
  @MaxLength(100, { message: VALIDATION_MESSAGES.category.name.max })
  name: string;

  @ApiPropertyOptional({
    example: 'All drinks and beverages',
    description: 'Category description',
    nullable: true,
  })
  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.category.description.string })
  @MaxLength(255, { message: VALIDATION_MESSAGES.category.description.max })
  description?: string | null;

  @ApiPropertyOptional({
    example: true,
    description: 'Category active status',
    default: true,
  })
  @IsOptional()
  @IsBoolean({ message: VALIDATION_MESSAGES.category.isActive.boolean })
  isActive?: boolean;
}