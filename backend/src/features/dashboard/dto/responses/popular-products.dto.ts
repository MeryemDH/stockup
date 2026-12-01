/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { MobilePageInfoDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';

/* -------------------------------------------------------------------------- */
/*                          Popular Product Item DTO                          */
/* -------------------------------------------------------------------------- */
export class PopularProductItemDto {
  @ApiProperty() id!: string;

  @ApiProperty() name!: string;

  @ApiProperty({ type: Number }) price!: number;

  @ApiProperty({ nullable: true, type: String }) imageUrl!: string | null;

  @ApiProperty() category!: string;
}

/* -------------------------------------------------------------------------- */
/*                         Popular Products Response DTO                      */
/* -------------------------------------------------------------------------- */
export class PopularProductsResponseDto {
  @ApiProperty({ type: MobilePageInfoDto }) pageInfo!: MobilePageInfoDto;

  @ApiProperty({ type: [PopularProductItemDto] })
  nodes!: PopularProductItemDto[];
}
