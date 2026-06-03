/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Injectable, NotFoundException } from '@nestjs/common';
import { DiscountType, LanguageCode } from 'src/utils/enums';
import { SUCCESS_MESSAGES } from 'src/utils/constants/success-message.constant';
import { DatabaseService } from 'src/database/database.service';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { applyDiscount } from 'src/utils/helpers/apply-discount.helper';
import {
  Favorite_INCLUDE,
  FavoriteWithProduct,
} from './constants/favorite.selects';
import { GetFavoritesQueryDto } from './dto/requests/get-favorites.dto';
import { FavoriteActionResponseDto } from './dto/responses/favorite-action-response.dto';
import { GetFavoriteIdsResponseDto } from './dto/responses/get-favorite-ids-response.dto';
import {
  FavoriteProductNodeDto,
  GetFavoritesResponseDto,
} from './dto/responses/get-favorites-response.dto';
import { ERRORS } from 'src/utils/constants';

/* ************************************************************************ */
/*                                  Service                                 */
/* ************************************************************************ */
@Injectable()
export class FavoritesService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly i18nService: I18nService,
  ) {}

  /****************************************add***************************************/
  async add(
    productId: string,
    userId: string,
  ): Promise<FavoriteActionResponseDto> {
    const product = await this.databaseService.product.findFirst({
      where: {
        id: productId,
        isActive: true,
      },
      select: {
        id: true,
      },
    });

    if (!product) {
      throw new NotFoundException(ERRORS.favorite.productNotFound.message);
    }

    const existingFavorite = await this.databaseService.favorite.findUnique({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
      select: {
        id: true,
      },
    });

    if (existingFavorite) {
      return {
        success: true,
        message: 'Product is already in favorites',
      };
    }

    await this.databaseService.favorite.create({
      data: {
        userId,
        productId,
      },
    });

    return {
      success: true,
      message: SUCCESS_MESSAGES.Favorite.added,
    };
  }

  /****************************************remove***************************************/
  async remove(
    productId: string,
    userId: string,
  ): Promise<FavoriteActionResponseDto> {
    await this.databaseService.favorite.deleteMany({
      where: {
        userId,
        productId,
      },
    });

    return {
      success: true,
      message: SUCCESS_MESSAGES.Favorite.removed,
    };
  }

  /****************************************findIds***************************************/
  async findIds(userId: string): Promise<GetFavoriteIdsResponseDto> {
    const favorites = await this.databaseService.favorite.findMany({
      where: {
        userId,
        product: {
          isActive: true,
        },
      },
      select: {
        productId: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      productIds: favorites.map((favorite) => favorite.productId),
    };
  }

  /****************************************findAllMobile***************************************/
  async findAllMobile(
    query: GetFavoritesQueryDto,
    userId: string,
    lang: LanguageCode,
  ): Promise<GetFavoritesResponseDto> {
    const limit = Number(query.limit ?? 10);
    const take = limit + 1;

    const favorites = await this.databaseService.favorite.findMany({
      where: {
        userId,
        product: {
          isActive: true,
        },
      },
      include: Favorite_INCLUDE,
      orderBy: {
        id: 'asc',
      },
      take,
      ...(query.cursor
        ? {
            cursor: {
              id: query.cursor,
            },
            skip: 1,
          }
        : {}),
    });

    const hasNextPage = favorites.length > limit;
    const nodes = hasNextPage ? favorites.slice(0, limit) : favorites;

    const nextCursor = hasNextPage
      ? (nodes[nodes.length - 1]?.id ?? null)
      : null;

    return {
      pageInfo: {
        nextCursor,
        hasNextPage,
      },
      nodes: nodes.map((favorite) =>
        this.formatFavoriteProductNode(favorite, lang),
      ),
    };
  }

  /****************************************formatFavoriteProductNode***************************************/
  private formatFavoriteProductNode(
    favorite: FavoriteWithProduct,
    lang: LanguageCode,
  ): FavoriteProductNodeDto {
    const product = favorite.product;

    const originalPrice = Number(product.price ?? 0);
    const promo = this.getActiveDiscount(favorite);

    const { discountAmount, finalPrice } = applyDiscount(originalPrice, promo);

    const description = product.descriptionKey
      ? (this.i18nService.buildDisplayName(product.descriptionKey, lang) ??
        undefined)
      : undefined;

    return {
      favoriteId: favorite.id,
      favoriteCreatedAt: favorite.createdAt,

      id: product.id,

      productDisplayName: this.i18nService.buildDisplayName(
        product.displayNameKey,
        lang,
      )!,

      description,

      stockStatus: product.stockStatus,
      saleUnit: product.saleUnit,
      stock: product.stock,
      maxQuantityPerOrder: product.maxQuantityPerOrder ?? null,

      price: finalPrice,

      images: product.images.map((image) => ({
        cloudinaryId: image.cloudinaryId,
        url: image.url,
        order: image.order,
      })),

      discount: promo
        ? {
            discountType: promo.discountType,
            discountValue: promo.discountValue,
            originalPrice,
            discountAmount,
            finalPrice,
          }
        : null,
    };
  }

  /****************************************getActiveDiscount***************************************/
  private getActiveDiscount(favorite: FavoriteWithProduct): {
    discountId: string;
    discountType: DiscountType;
    discountValue: number;
  } | null {
    const now = new Date();

    const discountProduct = favorite.product.Discounts.find((item) => {
      const discount = item.discount;

      return discount.startDate <= now && discount.endDate >= now;
    });

    if (!discountProduct) {
      return null;
    }

    return {
      discountId: discountProduct.discount.id,
      discountType: discountProduct.discount.discountType as DiscountType,
      discountValue: discountProduct.discount.discountValue,
    };
  }
}
