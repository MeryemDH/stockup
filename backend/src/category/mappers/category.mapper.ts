/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Category } from '@prisma/client';
import { CategoryResponseDto } from '../dto/responses/category-response.dto';

/* -------------------------------------------------------------------------- */
/*                              Category Mapper                               */
/* -------------------------------------------------------------------------- */

export class CategoryMapper {
  /**
   * Maps a single Category entity to a CategoryResponseDto.
   * @param {Category} category - Category entity.
   * @returns {CategoryResponseDto} - CategoryResponseDto.
   */
  static toResponseDto(category: Category): CategoryResponseDto {
    return {
      id: category.id,
      name: category.name,
      description: category.description,
      isActive: category.isActive,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    };
  }

  /**
   * Maps a list of Category entities to a list of CategoryResponseDto.
   * @param {Category[]} categories - List of Category entities.
   * @returns {CategoryResponseDto[]} - List of CategoryResponseDto.
   */
  static toResponseDtoList(categories: Category[]): CategoryResponseDto[] {
    return categories.map((category) => this.toResponseDto(category));
  }
}