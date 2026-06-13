/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { LegalVerificationStatus, Prisma } from '@prisma/client';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants';
import { GetCustomersQueryDto } from '../customers/dto/requests/get-customers';
import { GetCustomersResponseDto } from '../customers/dto/responses/get-customers';
import {
  CustomerResponseDto,
  CustomerOrderSummaryDto,
  GetCustomerOrdersResponseDto,
} from '../customers/dto/responses/get-customer';
import { CUSTOMER_DETAILS_SELECT } from './constants/customers.selects';
import { UpdateMeBodyDto } from './dto/requests/update-me';
import { UpdateVerificationStatusDto } from './dto/requests/update-customer';
import { CustomersStatsResponseDto } from './dto/responses/get-customers-stats.dto';
import { MobileUser } from '../auth/types';

/*-------------------------------------------------------------------------- */
/*                             Customers Service                            */
/*-------------------------------------------------------------------------- */
@Injectable()
export class CustomersService {
  constructor(private readonly databaseService: DatabaseService) {}

  /**************************************findAllCustomers****************************** */
  async findAllCustomers(
    query: GetCustomersQueryDto,
  ): Promise<GetCustomersResponseDto> {
    const { page, limit, accountStatus, search, isVerified } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.UserWhereInput = {
      deletedAt: null,
      role: 'CUSTOMER',
      ...(accountStatus !== undefined && { accountStatus }),
      ...(isVerified !== undefined && {
        isVerified: isVerified === 'true',
      }),
      ...(search && {
        OR: [
          { username: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
          { profile: { shopName: { contains: search, mode: 'insensitive' } } },
          {
            profile: { phoneNumber: { contains: search, mode: 'insensitive' } },
          },
        ],
      }),
    };

    const [customers, totalCount] = await Promise.all([
      this.databaseService.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: CUSTOMER_DETAILS_SELECT,
      }),
      this.databaseService.user.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: customers.map((customer) => this.formatCustomer(customer)),
    };
  }

  /**************************************findCustomerOrders****************************** */
  async findCustomerOrders(
    customerId: string,
    page: number,
    limit: number,
  ): Promise<GetCustomerOrdersResponseDto> {
    const customer = await this.databaseService.user.findFirst({
      where: { id: customerId, role: 'CUSTOMER', deletedAt: null },
      select: { id: true },
    });
    if (!customer) throw new AppException(ERRORS.user.userNotFound);

    const skip = (page - 1) * limit;
    const [orders, total] = await Promise.all([
      this.databaseService.order.findMany({
        where: { userId: customerId },
        select: {
          id: true,
          orderNumber: true,
          status: true,
          totalAmount: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.databaseService.order.count({ where: { userId: customerId } }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, total),
      nodes: orders as CustomerOrderSummaryDto[],
    };
  }

  /**************************************findOneCustomers****************************** */
  async findOneCustomer(customerId: string): Promise<CustomerResponseDto> {
    const customer = await this.databaseService.user.findFirst({
      where: {
        id: customerId,
        role: 'CUSTOMER',
        deletedAt: null,
      },
      select: CUSTOMER_DETAILS_SELECT,
    });

    if (!customer) {
      throw new AppException(ERRORS.user.userNotFound);
    }

    return this.formatCustomer(customer);
  }

  /**************************************updateVerificationStatus****************************** */
  async updateVerificationStatus(
    customerId: string,
    dto: UpdateVerificationStatusDto,
  ): Promise<CustomerResponseDto> {
    const customer = await this.databaseService.user.findFirst({
      where: { id: customerId, role: 'CUSTOMER', deletedAt: null },
      select: { id: true, profile: { select: { id: true } } },
    });

    if (!customer) throw new AppException(ERRORS.user.userNotFound);
    if (!customer.profile) throw new AppException(ERRORS.user.profileNotFound);

    const updated = await this.databaseService.user.update({
      where: { id: customerId },
      data: {
        profile: {
          update: {
            legalVerificationStatus: dto.legalVerificationStatus,
          },
        },
      },
      select: CUSTOMER_DETAILS_SELECT,
    });

    return this.formatCustomer(updated);
  }
  /**************************************updateMe****************************** */
  async updateMe(
    customerId: string,
    dto: UpdateMeBodyDto,
  ): Promise<CustomerResponseDto> {
    const customer = await this.databaseService.user.findFirst({
      where: {
        id: customerId,
        role: 'CUSTOMER',
        deletedAt: null,
      },
      select: { id: true, profile: { select: { id: true } } },
    });

    if (!customer) {
      throw new AppException(ERRORS.user.userNotFound);
    }

    if (!customer.profile) {
      throw new AppException(ERRORS.user.profileNotFound);
    }

    const {
      username,
      shopName,
      address,
      city,
      postalCode,
      mapsUrl,
      nationalIdImageUrl,
      legalDocumentUrl,
      userImageUrl,
    } = dto;

    const updated = await this.databaseService.user.update({
      where: { id: customerId },
      data: {
        ...(username !== undefined && { username }),
        profile: {
          update: {
            ...(shopName !== undefined && { shopName }),
            ...(address !== undefined && { address }),
            ...(city !== undefined && { city }),
            ...(postalCode !== undefined && { postalCode }),
            ...(mapsUrl !== undefined && { mapsUrl }),
            ...(nationalIdImageUrl !== undefined && { nationalIdImageUrl }),
            ...(userImageUrl !== undefined && { userImageUrl }),
            ...(legalDocumentUrl !== undefined && {
              legalDocumentUrl,
              legalVerificationStatus: LegalVerificationStatus.PENDING,
            }),
          },
        },
      },
      select: CUSTOMER_DETAILS_SELECT,
    });

    return this.formatCustomer(updated);
  }
  /*************************************getMe***********************************/

  /**
   * Retrieves the current authenticated user's profile information.
   * @param user - MobileUser object containing user information
   * @returns Promise with CustomerResponseDto containing user profile information
   */
  async getMe(user: MobileUser): Promise<CustomerResponseDto> {
    return this.formatCustomer(user);
  }
  /**************************************format************************************** */

  private formatCustomer(customer: any): CustomerResponseDto {
    return {
      id: customer.id,
      username: customer.username,
      isVerified: customer.isVerified,
      email: customer.email || '',
      accountStatus: customer.accountStatus,
      profile: customer.profile
        ? {
            id: customer.profile.id,
            phoneNumber: customer.profile.phoneNumber,
            shopName: customer.profile.shopName,
            address: customer.profile.address,
            city: customer.profile.city,
            postalCode: customer.profile.postalCode,
            mapsUrl: customer.profile.mapsUrl,
            nationalIdImageUrl: customer.profile.nationalIdImageUrl,
            legalDocumentUrl: customer.profile.legalDocumentUrl,
            userImageUrl: customer.profile.userImageUrl,
            legalVerificationStatus: customer.profile.legalVerificationStatus,
            createdAt: customer.profile.createdAt,
            updatedAt: customer.profile.updatedAt,
          }
        : null,
      orderCount: customer._count?.orders ?? 0,
      createdAt: customer.createdAt,
      updatedAt: customer.updatedAt,
    };
  }

  /* ======================== getStats ======================== */
  async getStats(): Promise<CustomersStatsResponseDto> {
    const baseWhere = { role: 'CUSTOMER' as any, deletedAt: null };
    const [total, active, verified, pendingLegal] =
      await this.databaseService.$transaction([
        this.databaseService.user.count({ where: baseWhere }),
        this.databaseService.user.count({ where: { ...baseWhere, accountStatus: 'ACTIVE' } }),
        this.databaseService.user.count({ where: { ...baseWhere, isVerified: true } }),
        this.databaseService.user.count({
          where: { ...baseWhere, profile: { legalVerificationStatus: 'PENDING' } },
        }),
      ]);
    return { total, active, verified, pendingLegal };
  }
}
