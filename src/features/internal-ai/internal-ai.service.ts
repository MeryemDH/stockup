import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CartService } from 'src/features/cart/cart.service';
import { DatabaseService } from 'src/database/database.service';
import { RecommendationService } from 'src/features/recommendation/recommendation.service';
import { LanguageCode, StockStatus } from 'src/utils/enums';
import { InternalAiCartBodyDto } from './dto/requests/internal-ai-cart-body.dto';
import { InternalAiAvailabilityQueryDto } from './dto/requests/internal-ai-product-query.dto';
import { InternalAiRecommendationsQueryDto } from './dto/requests/internal-ai-recommendations-query.dto';
import { InternalAiSearchQueryDto } from './dto/requests/internal-ai-search-query.dto';
import {
  InternalAiAddToCartResponse,
  InternalAiAvailabilityResponse,
  InternalAiAvailabilityStatus,
  InternalAiProductListResponse,
  InternalAiProductSummary,
  InternalAiProductPriceResponse,
} from './internal-ai.types';

type ProductWithDisplayName = {
  id: string;
  displayNameKey: {
    translations: Array<{ language: LanguageCode; text: string }>;
  };
};

type RecommendationNode = {
  product?: {
    id: string;
    productDisplayName?: {
      translations?: Array<{ language: LanguageCode | string; text: string }>;
    } | null;
  };
};

const PRODUCT_SEARCH_CANDIDATE_LIMIT = 50;
const PRODUCT_SEARCH_RESPONSE_LIMIT = 5;

@Injectable()
export class InternalAiService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly cartService: CartService,
    private readonly recommendationService: RecommendationService,
  ) {}

  async searchProducts(
    query: InternalAiSearchQueryDto,
  ): Promise<InternalAiProductListResponse> {
    const searchTokens = this.extractSearchTokens(query.q);

    const products = await this.databaseService.product.findMany({
      where: {
        isActive: true,
        OR: searchTokens.map((token) => ({
          displayNameKey: {
            translations: {
              some: {
                text: {
                  contains: token,
                  mode: 'insensitive',
                },
              },
            },
          },
        })),
      },
      take: PRODUCT_SEARCH_CANDIDATE_LIMIT,
      select: this.productSummarySelect(),
    });

    return {
      products: this.toProductSummaries(
        this.rankProductsBySearchTokens(products, searchTokens),
        PRODUCT_SEARCH_RESPONSE_LIMIT,
      ),
    };
  }

  async getProductPrice(
    productId: string,
  ): Promise<InternalAiProductPriceResponse> {
    const product = await this.databaseService.product.findFirst({
      where: { id: productId, isActive: true },
      select: { id: true, price: true },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return {
      productId: product.id,
      price: product.price,
      currency: 'TND',
    };
  }

  async getPublicAvailability(
    productId: string,
    query: InternalAiAvailabilityQueryDto,
  ): Promise<InternalAiAvailabilityResponse> {
    const product = await this.databaseService.product.findFirst({
      where: { id: productId, isActive: true },
      select: {
        stock: true,
        stockStatus: true,
        lowStockThreshold: true,
      },
    });

    if (!product) {
      return { availability: 'unknown' };
    }

    return {
      availability: this.toAvailabilityStatus(product, query.requestedQuantity),
    };
  }

  async addToCart(
    body: InternalAiCartBodyDto,
  ): Promise<InternalAiAddToCartResponse> {
    if (!body.clientId) {
      throw new BadRequestException('clientId is required');
    }

    if (!Number.isInteger(body.quantity) || body.quantity < 1) {
      throw new BadRequestException('quantity must be a positive integer');
    }

    const cart = await this.cartService.addItem(
      body.clientId,
      { productId: body.productId, quantity: body.quantity },
      LanguageCode.FR,
    );

    return {
      cartId: cart.id,
      productId: body.productId,
      quantity: body.quantity,
      status: 'added',
    };
  }

  async getRecommendations(
    query: InternalAiRecommendationsQueryDto,
  ): Promise<InternalAiProductListResponse> {
    if (query.productId) {
      const recommendations =
        await this.recommendationService.findProductRecommendations(
          query.productId,
          { page: 1, limit: 3 },
          LanguageCode.FR,
        );

      return {
        products: this.toRecommendationSummaries(recommendations.nodes),
      };
    }

    if (query.clientId) {
      const recommendations =
        await this.recommendationService.findMyRecommendations(
          query.clientId,
          { page: 1, limit: 3 },
          LanguageCode.FR,
        );

      return {
        products: this.toRecommendationSummaries(recommendations.nodes),
      };
    }

    if (query.categoryId) {
      const products = await this.databaseService.product.findMany({
        where: {
          isActive: true,
          categories: {
            some: { id: query.categoryId },
          },
        },
        take: 3,
        select: this.productSummarySelect(),
      });

      return { products: this.toProductSummaries(products, 3) };
    }

    return { products: [] };
  }

  private toAvailabilityStatus(
    product: {
      stock: number;
      stockStatus: StockStatus;
      lowStockThreshold: number;
    },
    requestedQuantity?: number,
  ): InternalAiAvailabilityStatus {
    if (
      product.stock <= 0 ||
      product.stockStatus === StockStatus.OUT_OF_STOCK
    ) {
      return 'out_of_stock';
    }

    if (requestedQuantity && product.stock < requestedQuantity) {
      return 'limited';
    }

    if (
      product.stockStatus === StockStatus.LOW_STOCK ||
      product.stock <= product.lowStockThreshold
    ) {
      return 'limited';
    }

    return 'available';
  }

  private productSummarySelect() {
    return {
      id: true,
      displayNameKey: {
        select: {
          translations: {
            select: {
              language: true,
              text: true,
            },
          },
        },
      },
    } as const;
  }

  private extractSearchTokens(query: string): string[] {
    const stopWords = new Set([
      '3andkom',
      '9adech',
      'andkom',
      'b9adech',
      'bel',
      'ce',
      'chnia',
      'chnowa',
      'combien',
      'de',
      'des',
      'disponible',
      'du',
      'el',
      'est',
      'exactement',
      'fama',
      'fel',
      'l',
      'la',
      'le',
      'lel',
      'les',
      'mawjoud',
      'mt3',
      'mta3',
      'prix',
      'que',
      'quel',
      'quelle',
      'soum',
      'stock',
      'win',
    ]);

    const normalizedQuery = this.normalizeSearchText(query);
    const usefulTokens = normalizedQuery
      .split(/\s+/)
      .filter((token) => this.isUsefulSearchToken(token, stopWords));

    return usefulTokens.length > 0 ? [...new Set(usefulTokens)] : [query];
  }

  private isUsefulSearchToken(token: string, stopWords: Set<string>): boolean {
    if (token.length === 0 || stopWords.has(token)) {
      return false;
    }

    return token.length >= 3 || /\d/.test(token);
  }

  private normalizeSearchText(value: string): string {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  }

  private rankProductsBySearchTokens(
    products: ProductWithDisplayName[],
    tokens: string[],
  ): ProductWithDisplayName[] {
    const rankedProducts = products
      .map((product, index) => {
        const productName = this.resolveFrenchName(
          product.displayNameKey.translations,
        );
        const normalizedName = this.normalizeSearchText(productName);
        const matchedTokenCount = tokens.filter((token) =>
          normalizedName.includes(token),
        ).length;

        return {
          product,
          index,
          matchedTokenCount,
          matchesAllTokens: matchedTokenCount === tokens.length,
        };
      })
      .filter((rankedProduct) => rankedProduct.matchedTokenCount > 0);

    if (tokens.length > 1) {
      const fullMatches = rankedProducts.filter(
        (rankedProduct) => rankedProduct.matchesAllTokens,
      );

      if (fullMatches.length > 0) {
        return fullMatches.map((rankedProduct) => rankedProduct.product);
      }
    }

    return rankedProducts
      .sort(
        (left, right) =>
          right.matchedTokenCount - left.matchedTokenCount ||
          left.index - right.index,
      )
      .map((rankedProduct) => rankedProduct.product);
  }

  private toProductSummaries(
    products: ProductWithDisplayName[],
    limit: number,
  ): InternalAiProductSummary[] {
    return products.slice(0, limit).map((product) => ({
      id: product.id,
      name: this.resolveFrenchName(product.displayNameKey.translations),
    }));
  }

  private toRecommendationSummaries(
    nodes: RecommendationNode[],
  ): InternalAiProductSummary[] {
    return nodes
      .slice(0, 3)
      .map((node) => node.product)
      .filter(
        (product): product is NonNullable<RecommendationNode['product']> =>
          Boolean(product),
      )
      .map((product) => ({
        id: product.id,
        name: this.resolveFrenchName(
          product.productDisplayName?.translations ?? [],
        ),
      }));
  }

  private resolveFrenchName(
    translations: Array<{ language: LanguageCode | string; text: string }>,
  ): string {
    return (
      translations.find(
        (translation) => translation.language === LanguageCode.FR,
      )?.text ??
      translations[0]?.text ??
      ''
    );
  }
}
