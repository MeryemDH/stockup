/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { GetMobileResponseDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
import { DiscountProductDto } from 'src/common/dto/responses/discout.dto';
import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';
import { SaleUnit, StockStatus } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                      Favorite Product Image DTO                            */
/* -------------------------------------------------------------------------- */

export class FavoriteProductImageDto {
  @ApiProperty({})
  cloudinaryId!: string;

  @ApiProperty({})
  url!: string;

  @ApiProperty({})
  order!: number;
}

/* -------------------------------------------------------------------------- */
/*                      Favorite Product Node DTO                             */
/* -------------------------------------------------------------------------- */

export class FavoriteProductNodeDto {
  @ApiProperty({
    example: 'cmmlvw4ku0002wgv1ymbgds61',
    description: 'Favorite relation ID',
  })
  favoriteId!: string;

  @ApiProperty({
    example: '2026-05-27T20:40:01.284Z',
    description: 'Date when the product was added to favorites',
  })
  favoriteCreatedAt!: Date;

  @ApiProperty({ example: 'clxyz5678', description: 'Product ID' })
  id!: string;

  @ApiProperty({
    type: LocalizedTextDto,
    description: 'Nom de produit avec traductions',
  })
  productDisplayName!: LocalizedTextDto;

  @ApiPropertyOptional({
    type: LocalizedTextDto,
    description: 'Description avec traductions',
  })
  description?: LocalizedTextDto;

  @ApiProperty({ enum: StockStatus })
  stockStatus!: StockStatus;

  @ApiProperty({ enum: SaleUnit })
  saleUnit!: SaleUnit;

  @ApiProperty({})
  stock!: number;

  @ApiProperty({ nullable: true })
  maxQuantityPerOrder!: number | null;

  @ApiProperty({})
  price!: number;

  @ApiProperty({ type: [FavoriteProductImageDto] })
  images!: FavoriteProductImageDto[];

  @ApiPropertyOptional({
    type: DiscountProductDto,
    nullable: true,
  })
  discount!: DiscountProductDto | null;
}

/* -------------------------------------------------------------------------- */
/*                          Get Favorites Response DTO                        */
/* -------------------------------------------------------------------------- */

export class GetFavoritesResponseDto extends GetMobileResponseDto<FavoriteProductNodeDto> {
  @ApiProperty({ type: [FavoriteProductNodeDto] })
  declare nodes: FavoriteProductNodeDto[];
}
