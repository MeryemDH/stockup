/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiProperty } from '@nestjs/swagger';

/* ************************************************************************ */
/*                                   DTO                                    */
/* ************************************************************************ */
export class CreateSuggestedProductResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  brand!: string;

  @ApiProperty()
  description!: string;

  @ApiProperty()
  createdAt!: Date;
}
