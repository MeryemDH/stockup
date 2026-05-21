import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProductBaseDto } from './product-base.dto';

export class CreateProductResponseDto extends ProductBaseDto {
  @ApiProperty()
  displayNameId!: string;

  @ApiPropertyOptional()
  descriptionId?: string;
}
