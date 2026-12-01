/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Controller, Get, Param, Query } from '@nestjs/common';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/utils/enums';
import { CUSTOMERS_ROUTE } from './constants/customers.routes';
import { GetCustomersResponseDto } from './dto/responses/get-customers';
import { GetCustomersQueryDto } from './dto/requests/get-customers';
import { CustomerResponseDto } from './dto/responses/get-customer';
import { CustomersService } from './customer.service';

/* -------------------------------------------------------------------------- */
/*                             Customers Controller                            */
/* -------------------------------------------------------------------------- */
@Controller(CUSTOMERS_ROUTE.BASE)
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  /*************************************findAll***********************************/
  @Get(CUSTOMERS_ROUTE.FIND_ALL.path)
  @ResponseMessage(CUSTOMERS_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...CUSTOMERS_ROUTE.FIND_ALL,
    type: GetCustomersResponseDto,
  })
  @Roles(Role.ADMIN, Role.SUPPORT)
  /**
   * Retrieves all customers matching the given query.
   * @param query - Query to filter customers (page, limit, accountStatus, search, isVerified).
   * @returns The matching customers with their details and profile.
   */
  findAllCustomers(
    @Query() query: GetCustomersQueryDto,
  ): Promise<GetCustomersResponseDto> {
    return this.customersService.findAllCustomers(query);
  }

  /*************************************findOne***********************************/
  @Get(CUSTOMERS_ROUTE.FIND_ONE.path)
  @ResponseMessage(CUSTOMERS_ROUTE.FIND_ONE.responseMessage)
  @SwaggerResponse({
    ...CUSTOMERS_ROUTE.FIND_ONE,
    type: CustomerResponseDto,
  })
  @Roles(Role.ADMIN, Role.SUPPORT)
  /**
   * Retrieves a specific customer by ID along with their profile.
   * @param customerId - The ID of the customer to retrieve.
   * @returns The customer details with their profile.
   */
  findOneCustomer(
    @Param('customerId') customerId: string,
  ): Promise<CustomerResponseDto> {
    return this.customersService.findOneCustomer(customerId);
  }
}
