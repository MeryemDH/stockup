import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';
import { ProductBaseDto } from './product-base.dto';
import { DiscountProductDto } from 'src/common/dto/responses/discout.dto';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ProductFullDto extends ProductBaseDto {
  @ApiProperty({ type: LocalizedTextDto })
  productDisplayName!: LocalizedTextDto;

  @ApiPropertyOptional({ type: LocalizedTextDto })
  description?: LocalizedTextDto;

  @ApiProperty({ type: DiscountProductDto })
  discount!: DiscountProductDto;
}
