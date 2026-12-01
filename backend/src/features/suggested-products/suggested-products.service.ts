/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { AppException } from 'src/common/exceptions/app.exception';
import { DatabaseService } from 'src/database/database.service';
import { ERRORS } from 'src/utils/constants';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import {
  SUGGESTED_PRODUCT_DASHBOARD_SELECT,
  SUGGESTED_PRODUCT_MOBILE_SELECT,
  SuggestedProductDashboardPayload,
} from './constants/suggested-product.selects';
import { CreateSuggestedProductDto } from './dto/requests/create-suggested-product.dto';
import { GetSuggestedProductsDashboardQueryDto } from './dto/requests/get-suggested-products.dto';
import { UpdateSuggestedProductStatusDto } from './dto/requests/update-suggested-product-status.dto';
import { CreateSuggestedProductResponseDto } from './dto/responses/create-suggested-product.dto';
import {
  GetSuggestedProductsDashboardResponseDto,
  SuggestedProductCardDto,
  SuggestedProductCustomerDto,
} from './dto/responses/get-suggested-products.dto';
import { UpdateSuggestedProductStatusResponseDto } from './dto/responses/update-suggested-product-status.dto';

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

  /*****************************updateStatus (dashboard)***************************** */
  async updateStatus(
    suggestionId: string,
    dto: UpdateSuggestedProductStatusDto,
  ): Promise<UpdateSuggestedProductStatusResponseDto> {
    if (dto.isRead === undefined && dto.isDone === undefined) {
      throw new AppException(ERRORS.nest.validation);
    }

    const existing = await this.databaseService.suggestedProduct.findUnique({
      where: { id: suggestionId },
      select: {
        id: true,
        isRead: true,
        readAt: true,
        isDone: true,
        doneAt: true,
      },
    });

    if (!existing) throw new AppException(ERRORS.suggestedProduct.notFound);

    const now = new Date();
    const nextIsDone = dto.isDone ?? existing.isDone;
    const nextIsRead = nextIsDone ? true : (dto.isRead ?? existing.isRead);

    return this.databaseService.suggestedProduct.update({
      where: { id: suggestionId },
      data: {
        isRead: nextIsRead,
        readAt: nextIsRead ? (existing.readAt ?? now) : null,
        ...(dto.isDone !== undefined && {
          isDone: nextIsDone,
          doneAt: nextIsDone ? (existing.doneAt ?? now) : null,
        }),
      },
      select: {
        id: true,
        isRead: true,
        readAt: true,
        isDone: true,
        doneAt: true,
        updatedAt: true,
      },
    });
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
      isRead: raw.isRead,
      readAt: raw.readAt,
      isDone: raw.isDone,
      doneAt: raw.doneAt,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
      customer,
    };
  }
}
