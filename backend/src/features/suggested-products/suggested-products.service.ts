/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import {
  SUGGESTED_PRODUCT_DASHBOARD_SELECT,
  SUGGESTED_PRODUCT_MOBILE_SELECT,
  SuggestedProductDashboardPayload,
} from './constants/suggested-product.selects';
import { CreateSuggestedProductDto } from './dto/requests/create-suggested-product.dto';
import { GetSuggestedProductsDashboardQueryDto } from './dto/requests/get-suggested-products.dto';
import { CreateSuggestedProductResponseDto } from './dto/responses/create-suggested-product.dto';
import {
  GetSuggestedProductsDashboardResponseDto,
  SuggestedProductCardDto,
  SuggestedProductCustomerDto,
} from './dto/responses/get-suggested-products.dto';

/* -------------------------------------------------------------------------- */
/*                         SuggestedProducts Service                          */
/* -------------------------------------------------------------------------- */
@Injectable()
export class SuggestedProductsService {
  constructor(private readonly databaseService: DatabaseService) {}

  /*****************************createSuggestion (mobile)***************************** */
  async createSuggestion(
    userId: string,
    dto: CreateSuggestedProductDto,
  ): Promise<CreateSuggestedProductResponseDto> {
    const suggestion = await this.databaseService.suggestedProduct.create({
      data: {
        userId,
        brand: dto.brand,
        description: dto.description,
      },
      select: SUGGESTED_PRODUCT_MOBILE_SELECT,
    });

    return suggestion;
  }

  /*****************************findAll (dashboard)***************************** */
  async findAll(
    query: GetSuggestedProductsDashboardQueryDto,
  ): Promise<GetSuggestedProductsDashboardResponseDto> {
    const { page, limit, search } = query;
    const skip = (page - 1) * limit;

    const where = {
      ...(search && {
        OR: [
          { brand: { contains: search, mode: 'insensitive' as const } },
          { description: { contains: search, mode: 'insensitive' as const } },
          {
            user: {
              username: { contains: search, mode: 'insensitive' as const },
            },
          },
        ],
      }),
    };

    const [suggestions, total] = await Promise.all([
      this.databaseService.suggestedProduct.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: SUGGESTED_PRODUCT_DASHBOARD_SELECT,
      }),
      this.databaseService.suggestedProduct.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, total),
      nodes: suggestions.map((s) => this.formatCard(s)),
    };
  }

  /* ─── private helpers ──────────────────────────────────────────────── */
  private formatCard(
    raw: SuggestedProductDashboardPayload,
  ): SuggestedProductCardDto {
    const customer: SuggestedProductCustomerDto = {
      id: raw.user.id,
      username: raw.user.username,
      shopName: raw.user.profile?.shopName ?? null,
      phoneNumber: raw.user.profile?.phoneNumber ?? null,
    };

    return {
      id: raw.id,
      brand: raw.brand,
      description: raw.description,
      createdAt: raw.createdAt,
      customer,
    };
  }
}
