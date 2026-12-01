import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Public } from 'src/common/decorators/public.decorator';
import { InternalApiKeyGuard } from 'src/common/guards/internal-api-key.guard';
import { InternalAiCartBodyDto } from './dto/requests/internal-ai-cart-body.dto';
import { InternalAiAvailabilityQueryDto } from './dto/requests/internal-ai-product-query.dto';
import { InternalAiRecommendationsQueryDto } from './dto/requests/internal-ai-recommendations-query.dto';
import { InternalAiSearchQueryDto } from './dto/requests/internal-ai-search-query.dto';
import { InternalAiService } from './internal-ai.service';
import {
  InternalAiAddToCartResponse,
  InternalAiAvailabilityResponse,
  InternalAiProductListResponse,
  InternalAiProductPriceResponse,
} from './internal-ai.types';

@Public()
@UseGuards(InternalApiKeyGuard)
@Controller('internal/ai')
export class InternalAiController {
  constructor(private readonly internalAiService: InternalAiService) {}

  @Get('products/search')
  searchProducts(
    @Query() query: InternalAiSearchQueryDto,
  ): Promise<InternalAiProductListResponse> {
    return this.internalAiService.searchProducts(query);
  }

  @Get('products/:productId/price')
  getProductPrice(
    @Param('productId') productId: string,
  ): Promise<InternalAiProductPriceResponse> {
    return this.internalAiService.getProductPrice(productId);
  }

  @Get('products/:productId/availability')
  getPublicAvailability(
    @Param('productId') productId: string,
    @Query() query: InternalAiAvailabilityQueryDto,
  ): Promise<InternalAiAvailabilityResponse> {
    return this.internalAiService.getPublicAvailability(productId, query);
  }

  @Post('cart/items')
  addToCart(
    @Body() body: InternalAiCartBodyDto,
  ): Promise<InternalAiAddToCartResponse> {
    return this.internalAiService.addToCart(body);
  }

  @Get('recommendations')
  getRecommendations(
    @Query() query: InternalAiRecommendationsQueryDto,
  ): Promise<InternalAiProductListResponse> {
    return this.internalAiService.getRecommendations(query);
  }
}
