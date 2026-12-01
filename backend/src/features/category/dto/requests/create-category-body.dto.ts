/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                           Create Category Body DTO                         */
/* -------------------------------------------------------------------------- */

export class CreateCategoryBodyDto {
  @ApiProperty({})
  @IsString({ message: VALIDATION_MESSAGES.category.name.string })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.category.name.required })
  @MaxLength(100, { message: VALIDATION_MESSAGES.category.name.max })
  displayNameInFr!: string;

  @ApiProperty({})
  @IsString({ message: VALIDATION_MESSAGES.category.name.string })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.category.name.required })
  @MaxLength(100, { message: VALIDATION_MESSAGES.category.name.max })
  displayNameInAr!: string;

  @ApiProperty({})
  @IsString({ message: VALIDATION_MESSAGES.category.name.string })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.category.name.required })
  @MaxLength(100, { message: VALIDATION_MESSAGES.category.name.max })
  displayNameInEn!: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.category.description.string })
  @MaxLength(255, { message: VALIDATION_MESSAGES.category.description.max })
  descriptionInFr?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.category.description.string })
  @MaxLength(255, { message: VALIDATION_MESSAGES.category.description.max })
  descriptionInAr?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString({ message: VALIDATION_MESSAGES.category.description.string })
  @MaxLength(255, { message: VALIDATION_MESSAGES.category.description.max })
  descriptionInEn?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Category active status',
    default: true,
  })
  @IsOptional()
  @IsBoolean({ message: VALIDATION_MESSAGES.category.isActive.boolean })
  isActive?: boolean;

  @ApiPropertyOptional({
    example: false,
    description: 'Category popularity status',
    default: false,
  })
  @IsOptional()
  @IsBoolean({ message: VALIDATION_MESSAGES.category.isPopular.boolean })
  isPopular?: boolean;

  @ApiPropertyOptional({
    example: false,
    description: 'Category new status',
    default: false,
  })
  @IsOptional()
  @IsBoolean({ message: VALIDATION_MESSAGES.category.isNew.boolean })
  isNew?: boolean;

  @ApiPropertyOptional({
    example: 'https://res.cloudinary.com/demo/image/upload/icon.png',
    description: 'URL of the category icon stored on Cloudinary',
  })
  @IsOptional()
  @IsString()
  iconUrl?: string;

  @ApiPropertyOptional({
    example: 'categories/abc123',
    description: 'Cloudinary public_id for the category icon',
  })
  @IsOptional()
  @IsString()
  iconCloudinaryId?: string;
}
