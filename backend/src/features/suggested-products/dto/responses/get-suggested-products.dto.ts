/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';

/* ************************************************************************ */
/*                               Nested DTOs                                */
/* ************************************************************************ */
export class SuggestedProductCustomerDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  username!: string;

  @ApiPropertyOptional()
  shopName?: string | null;

  @ApiPropertyOptional()
  phoneNumber?: string | null;
}

export class SuggestedProductCardDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  brand!: string;

  @ApiProperty()
  description!: string;

  @ApiProperty()
  isRead!: boolean;

  @ApiPropertyOptional({ nullable: true })
  readAt?: Date | null;

  @ApiProperty()
  isDone!: boolean;

  @ApiPropertyOptional({ nullable: true })
  doneAt?: Date | null;

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;

  @ApiProperty({ type: SuggestedProductCustomerDto })
  customer!: SuggestedProductCustomerDto;
}

/* ************************************************************************ */
/*                            Paginated Response                             */
/* ************************************************************************ */
export class GetSuggestedProductsDashboardResponseDto extends PaginatedResponseDto<SuggestedProductCardDto> {
  @ApiProperty({ type: [SuggestedProductCardDto] })
  declare nodes: SuggestedProductCardDto[];
}
