/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/utils/enums';
import { CUSTOMERS_ROUTE } from './constants/customers.routes';
import { GetCustomersResponseDto } from './dto/responses/get-customers';
import { GetCustomersQueryDto } from './dto/requests/get-customers';
import { PaginationQueryDto } from 'src/common/dto/requests/pagination-query.dto';
import {
  CustomerResponseDto,
  GetCustomerOrdersResponseDto,
} from './dto/responses/get-customer';
import { CustomersService } from './customer.service';
import { UpdateMeBodyDto } from './dto/requests/update-me';
import { UpdateVerificationStatusDto } from './dto/requests/update-customer';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import type { MobileUser } from '../auth/types';
import { CustomersStatsResponseDto } from './dto/responses/get-customers-stats.dto';

/* -------------------------------------------------------------------------- */
/*                             Customers Controller                            */
/* -------------------------------------------------------------------------- */
@Controller(CUSTOMERS_ROUTE.BASE)
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}
  /*************************************updateMe***********************************/
  @Patch(CUSTOMERS_ROUTE.UPDATE_ME.path)
  @ResponseMessage(CUSTOMERS_ROUTE.UPDATE_ME.responseMessage)
  @SwaggerResponse({
    ...CUSTOMERS_ROUTE.UPDATE_ME,
    type: CustomerResponseDto,
  })
  @Roles(Role.CUSTOMER)
  update(
    @Param('customerId') customerId: string,
    @Body() dto: UpdateMeBodyDto,
  ): Promise<CustomerResponseDto> {
    return this.customersService.updateMe(customerId, dto);
  }

  /*************************************MobileGetMe***********************************/
  @Get(CUSTOMERS_ROUTE.ME.path)
  @ResponseMessage(CUSTOMERS_ROUTE.ME.responseMessage)
  @Roles(Role.CUSTOMER)
  @SwaggerResponse({
    ...CUSTOMERS_ROUTE.ME,
    type: CustomerResponseDto,
  })
  /**
   * Get the current authenticated user's profile information.
   * @param user - SafeUser object containing user information
   * @returns Promise with user profile information
   */
  getMe(@CurrentUser() user: MobileUser): Promise<CustomerResponseDto> {
    return this.customersService.getMe(user);
  }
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

  /**************************************getStats****************************** */
  @Get(CUSTOMERS_ROUTE.STATS.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(CUSTOMERS_ROUTE.STATS.responseMessage)
  @SwaggerResponse({ ...CUSTOMERS_ROUTE.STATS, type: CustomersStatsResponseDto })
  getStats(): Promise<CustomersStatsResponseDto> {
    return this.customersService.getStats();
  }

  /*************************************findCustomerOrders***********************************/
  @Get(CUSTOMERS_ROUTE.FIND_CUSTOMER_ORDERS.path)
  @ResponseMessage(CUSTOMERS_ROUTE.FIND_CUSTOMER_ORDERS.responseMessage)
  @SwaggerResponse({
    ...CUSTOMERS_ROUTE.FIND_CUSTOMER_ORDERS,
    type: GetCustomerOrdersResponseDto,
  })
  @Roles(Role.ADMIN, Role.SUPPORT)
  findCustomerOrders(
    @Param('customerId') customerId: string,
    @Query() query: PaginationQueryDto,
  ): Promise<GetCustomerOrdersResponseDto> {
    return this.customersService.findCustomerOrders(
      customerId,
      query.page,
      query.limit,
    );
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

  /**************************************updateVerificationStatus****************************** */
  @Patch(CUSTOMERS_ROUTE.UPDATE_VERIFICATION_STATUS.path)
  @ResponseMessage(CUSTOMERS_ROUTE.UPDATE_VERIFICATION_STATUS.responseMessage)
  @SwaggerResponse({
    ...CUSTOMERS_ROUTE.UPDATE_VERIFICATION_STATUS,
    type: CustomerResponseDto,
  })
  @Roles(Role.ADMIN, Role.SUPPORT)
  updateVerificationStatus(
    @Param('customerId') customerId: string,
    @Body() dto: UpdateVerificationStatusDto,
  ): Promise<CustomerResponseDto> {
    return this.customersService.updateVerificationStatus(customerId, dto);
  }

}
