/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

/* ************************************************************************ */
/*                                   DTO                                    */
/* ************************************************************************ */
export class CreateSuggestedProductDto {
  @ApiProperty({ example: 'Samsung', description: 'Brand / Marque du produit' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  brand!: string;

  @ApiProperty({
    example: 'Smartphone Galaxy S24 128GB',
    description: 'Description du produit suggéré',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  description!: string;
}
