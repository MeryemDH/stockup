/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCategoryBodyDto } from './dto/requests/create-category-body.dto';
import { UpdateCategoryBodyDto } from './dto/requests/update-category-body.dto';
import { CategoryMapper } from './mappers/category.mapper';
import { ERRORS } from 'src/utils/constants';
import { DatabaseService } from 'src/database/database.service';
import { CategoryResponseDto } from './dto/responses/category-response.dto';

/* -------------------------------------------------------------------------- */
/*                               Category Service                             */
/* -------------------------------------------------------------------------- */

@Injectable()
export class CategoryService {
  constructor(private readonly databaseService: DatabaseService) {}

  /**
   * Creates a new category
   * @param createCategoryBodyDto - The request with category name, description, and optional active status
   * @param userId - The ID of the authenticated user
   * @returns A CategoryResponseDto with complete category information
   * @throws ConflictException if the category name is already used
   */
  async create(
    createCategoryBodyDto: CreateCategoryBodyDto,
    userId: string,
  ): Promise<CategoryResponseDto> {
    const normalizedName = createCategoryBodyDto.name.trim();

    const existingCategory = await this.databaseService.category.findFirst({
      where: {
        name: normalizedName,
        deletedAt: null,
      },
    });

    if (existingCategory) {
      throw new ConflictException(ERRORS.category.categoryNameAlreadyUsed);
    }

    const category = await this.databaseService.category.create({
      data: {
        name: normalizedName,
        description: createCategoryBodyDto.description,
        isActive: createCategoryBodyDto.isActive ?? true,
        createdById: userId,
      },
    });

    return CategoryMapper.toResponseDto(category);
  }

  /**
   * Finds all categories
   * @returns A list of CategoryResponseDto containing all category information
   */
  async findAll(): Promise<CategoryResponseDto[]> {
    const categories = await this.databaseService.category.findMany({
      where: {
        deletedAt: null,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return CategoryMapper.toResponseDtoList(categories);
  }

  /**
   * Finds a category by ID
   * @param id - The ID of the category
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws NotFoundException if the category is not found
   */
  async findOne(id: string): Promise<CategoryResponseDto> {
    const category = await this.databaseService.category.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!category) {
      throw new NotFoundException(ERRORS.category.categoryNotFound);
    }

    return CategoryMapper.toResponseDto(category);
  }

  /**
   * Updates a category
   * @param id - The ID of the category
   * @param updateCategoryBodyDto - The request with category name, description, and optional active status
   * @param userId - The ID of the authenticated user
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws ConflictException if the category name is already used
   * @throws NotFoundException if the category is not found
   */
  async update(
    id: string,
    updateCategoryBodyDto: UpdateCategoryBodyDto,
    userId: string,
  ): Promise<CategoryResponseDto> {
    await this.findOne(id);

    if (updateCategoryBodyDto.name) {
      const normalizedName = updateCategoryBodyDto.name.trim();

      const existingCategory = await this.databaseService.category.findFirst({
        where: {
          name: normalizedName,
          deletedAt: null,
          NOT: { id },
        },
      });

      if (existingCategory) {
        throw new ConflictException(ERRORS.category.categoryNameAlreadyUsed);
      }

      updateCategoryBodyDto.name = normalizedName;
    }

    const updatedCategory = await this.databaseService.category.update({
      where: { id },
      data: {
        ...updateCategoryBodyDto,
        updatedById: userId,
      },
    });

    return CategoryMapper.toResponseDto(updatedCategory);
  }

  /**
   * Removes a category by ID
   * @param id - The ID of the category
   * @param userId - The ID of the authenticated user
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws NotFoundException if the category is not found
   */
  async remove(id: string, userId: string): Promise<CategoryResponseDto> {
    await this.findOne(id);

    const deletedCategory = await this.databaseService.category.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        deletedById: userId,
      },
    });

    return CategoryMapper.toResponseDto(deletedCategory);
  }
}
