/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { CustomerResponseDto } from './get-customer';

/* -------------------------------------------------------------------------- */
/*                         Get Customers Response DTO                         */
/* -------------------------------------------------------------------------- */
export class GetCustomersResponseDto extends PaginatedResponseDto<CustomerResponseDto> {
  @ApiProperty({ type: [CustomerResponseDto] })
  declare nodes: CustomerResponseDto[];
}
