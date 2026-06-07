import { BadRequestException } from '@nestjs/common';
import { MODULE_METADATA } from '@nestjs/common/constants';
import { CartService } from 'src/features/cart/cart.service';
import { DatabaseService } from 'src/database/database.service';
import { RecommendationModule } from 'src/features/recommendation/recommendation.module';
import { RecommendationService } from 'src/features/recommendation/recommendation.service';
import { LanguageCode, StockStatus } from 'src/utils/enums';
import { InternalAiModule } from './internal-ai.module';
import { InternalAiService } from './internal-ai.service';

describe('InternalAiService', () => {
  let service: InternalAiService;
  let databaseService: {
    product: {
      findMany: jest.Mock;
      findFirst: jest.Mock;
    };
  };
  let cartService: {
    addItem: jest.Mock;
  };
  let recommendationService: {
    findMyRecommendations: jest.Mock;
    findProductRecommendations: jest.Mock;
  };

  beforeEach(() => {
    databaseService = {
      product: {
        findMany: jest.fn(),
        findFirst: jest.fn(),
      },
    };
    cartService = {
      addItem: jest.fn(),
    };
    recommendationService = {
      findMyRecommendations: jest.fn(),
      findProductRecommendations: jest.fn(),
    };

    service = new InternalAiService(
      databaseService as unknown as DatabaseService,
      cartService as unknown as CartService,
      recommendationService as unknown as RecommendationService,
    );
  });

  it('search products returns only id/name and max 5 items', async () => {
    databaseService.product.findMany.mockResolvedValueOnce(
      Array.from({ length: 6 }, (_, index) =>
        product(`p${index}`, `Produit ${index}`),
      ),
    );

    const response = await service.searchProducts({ q: 'produit' });

    expect(response.products).toHaveLength(5);
    expect(response.products[0]).toEqual({ id: 'p0', name: 'Produit 0' });
    expect(Object.keys(response.products[0])).toEqual(['id', 'name']);
    expect(databaseService.product.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ isActive: true }),
        take: 50,
      }),
    );
  });

  it('search extracts useful product tokens from French price question', async () => {
    databaseService.product.findMany.mockResolvedValueOnce([
      product('p1', 'Lait 1L'),
    ]);

    await service.searchProducts({ q: 'Quel est le prix de Lait 1L ?' });

    const terms = getSearchContainsTerms();
    expect(terms).toEqual(expect.arrayContaining(['lait', '1l']));
    expect(terms).not.toContain('Quel est le prix de Lait 1L ?');
    expect(terms).not.toEqual(['Quel est le prix de Lait 1L ?']);
  });

  it('search extracts useful product tokens from Tunisian price question', async () => {
    databaseService.product.findMany.mockResolvedValueOnce([
      product('p1', 'Lait 1L'),
    ]);

    await service.searchProducts({ q: '9adech soum Lait 1L ?' });

    const terms = getSearchContainsTerms();
    expect(terms).toEqual(expect.arrayContaining(['lait', '1l']));
    expect(terms).not.toContain('9adech');
    expect(terms).not.toContain('soum');
    expect(terms).not.toContain('9adech soum Lait 1L ?');
  });

  it('search ranks all-token product matches above partial matches', async () => {
    databaseService.product.findMany.mockResolvedValueOnce([
      product('p1', 'Huile de Coco Bio'),
      product('p2', "Masque Capillaire Huile d'Argan"),
      product('p3', 'Om\u00e9ga 3 Huile de Poisson 1000mg'),
    ]);

    const response = await service.searchProducts({
      q: 'b9adech el huile de coco',
    });

    expect(getSearchContainsTerms()).toEqual(
      expect.arrayContaining(['huile', 'coco']),
    );
    expect(getSearchContainsTerms()).not.toContain('b9adech');
    expect(getSearchContainsTerms()).not.toContain('el');
    expect(response.products).toEqual([
      { id: 'p1', name: 'Huile de Coco Bio' },
    ]);
  });

  it('search returns multiple products when a single useful token is ambiguous', async () => {
    databaseService.product.findMany.mockResolvedValueOnce([
      product('p1', 'Huile de Coco Bio'),
      product('p2', "Masque Capillaire Huile d'Argan"),
      product('p3', 'Om\u00e9ga 3 Huile de Poisson 1000mg'),
    ]);

    const response = await service.searchProducts({ q: 'b9adech el huile' });

    expect(getSearchContainsTerms()).toEqual(['huile']);
    expect(response.products).toEqual([
      { id: 'p1', name: 'Huile de Coco Bio' },
      { id: 'p2', name: "Masque Capillaire Huile d'Argan" },
      { id: 'p3', name: 'Om\u00e9ga 3 Huile de Poisson 1000mg' },
    ]);
  });

  it('search fuzzy matches Tropico when query has tropici typo', async () => {
    databaseService.product.findMany
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        product('p1', 'Tropico 1L'),
        product('p2', 'Jus Kids'),
        product('p3', 'Rand 25p'),
      ]);

    const response = await service.searchProducts({
      q: 'b9adech tropici 1l',
    });

    expect(getSearchContainsTerms()).toEqual(
      expect.arrayContaining(['tropici', '1l']),
    );
    expect(databaseService.product.findMany).toHaveBeenLastCalledWith(
      expect.objectContaining({
        where: { isActive: true },
        take: 100,
      }),
    );
    expect(response.products).toEqual([{ id: 'p1', name: 'Tropico 1L' }]);
  });

  it('search fuzzy matches Tropico when query has tropco typo', async () => {
    databaseService.product.findMany
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        product('p1', 'Tropico 1L'),
        product('p2', 'Jus Kids'),
        product('p3', 'Rand 25p'),
      ]);

    const response = await service.searchProducts({
      q: 'b9adech tropco 1l',
    });

    expect(response.products).toEqual([{ id: 'p1', name: 'Tropico 1L' }]);
  });

  it('search exact Tropico query still resolves Tropico 1L', async () => {
    databaseService.product.findMany.mockResolvedValueOnce([
      product('p1', 'Tropico 1L'),
      product('p2', 'Tropico Canette'),
      product('p3', 'Jus Kids'),
    ]);

    const response = await service.searchProducts({
      q: 'Quel est le prix de Tropico 1L ?',
    });

    expect(getSearchContainsTerms()).toEqual(
      expect.arrayContaining(['tropico', '1l']),
    );
    expect(response.products).toEqual([{ id: 'p1', name: 'Tropico 1L' }]);
    expect(databaseService.product.findMany).toHaveBeenCalledTimes(1);
  });

  it('short tokens are not fuzzy matched against unrelated products', async () => {
    databaseService.product.findMany
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        product('p1', 'Coq 500g'),
        product('p2', 'Jus Kids'),
        product('p3', 'Rand 25p'),
      ]);

    const response = await service.searchProducts({ q: 'coc' });

    expect(response).toEqual({ products: [] });
  });

  it('search removes Tunisian filler tokens and keeps iphone only', async () => {
    databaseService.product.findMany
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        product('p1', 'Gel Lavant Intime pH \u00c9quilibr\u00e9'),
        product('p2', "D\u00e9odorant Pierre d'Alun Naturel"),
      ]);

    const response = await service.searchProducts({ q: 'b9adech el iphone' });

    expect(response).toEqual({ products: [] });
    expect(getSearchContainsTerms()).toEqual(['iphone']);
  });

  it('search removes Tunisian filler tokens and keeps lait', async () => {
    databaseService.product.findMany.mockResolvedValueOnce([
      product('p1', 'Lait 1L'),
    ]);

    await service.searchProducts({ q: 'b9adech el lait' });

    expect(getSearchContainsTerms()).toEqual(['lait']);
  });

  it('search preserves useful normalized product and numeric tokens', async () => {
    databaseService.product.findMany.mockResolvedValueOnce([
      product('p1', 'Om\u00e9ga 3 Huile de Poisson 1000mg'),
    ]);

    await service.searchProducts({ q: 'Om\u00e9ga 3 Huile de Poisson 1000mg' });

    expect(getSearchContainsTerms()).toEqual(
      expect.arrayContaining(['omega', '3', 'huile', 'poisson', '1000mg']),
    );
    expect(getSearchContainsTerms()).not.toContain('de');
  });

  it('price endpoint returns productId/price/currency', async () => {
    databaseService.product.findFirst.mockResolvedValueOnce({
      id: 'p1',
      price: 4.5,
    });

    await expect(service.getProductPrice('p1')).resolves.toEqual({
      productId: 'p1',
      price: 4.5,
      currency: 'TND',
    });
  });

  it('availability endpoint never exposes stock or exact quantity', async () => {
    databaseService.product.findFirst.mockResolvedValueOnce({
      stock: 2,
      stockStatus: StockStatus.LOW_STOCK,
      lowStockThreshold: 5,
    });

    const response = await service.getPublicAvailability('p1', {
      requestedQuantity: 10,
    });

    expect(response).toEqual({ availability: 'limited' });
    expect(response).not.toHaveProperty('stock');
    expect(response).not.toHaveProperty('quantity');
    expect(response).not.toHaveProperty('lowStockThreshold');
  });

  it('availability maps OUT_OF_STOCK correctly', async () => {
    databaseService.product.findFirst.mockResolvedValueOnce({
      stock: 0,
      stockStatus: StockStatus.OUT_OF_STOCK,
      lowStockThreshold: 5,
    });

    await expect(service.getPublicAvailability('p1', {})).resolves.toEqual({
      availability: 'out_of_stock',
    });
  });

  it('availability maps LOW_STOCK correctly', async () => {
    databaseService.product.findFirst.mockResolvedValueOnce({
      stock: 3,
      stockStatus: StockStatus.LOW_STOCK,
      lowStockThreshold: 5,
    });

    await expect(service.getPublicAvailability('p1', {})).resolves.toEqual({
      availability: 'limited',
    });
  });

  it('availability maps normal stock correctly', async () => {
    databaseService.product.findFirst.mockResolvedValueOnce({
      stock: 20,
      stockStatus: StockStatus.IN_STOCK,
      lowStockThreshold: 5,
    });

    await expect(service.getPublicAvailability('p1', {})).resolves.toEqual({
      availability: 'available',
    });
  });

  it('add to cart requires clientId', async () => {
    await expect(
      service.addToCart({ productId: 'p1', quantity: 1, clientId: '' }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(cartService.addItem).not.toHaveBeenCalled();
  });

  it('add to cart requires positive integer quantity', async () => {
    await expect(
      service.addToCart({ productId: 'p1', quantity: 0, clientId: 'c1' }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(cartService.addItem).not.toHaveBeenCalled();
  });

  it('add to cart calls CartService.addItem with clientId', async () => {
    cartService.addItem.mockResolvedValueOnce({ id: 'cart1' });

    await expect(
      service.addToCart({ productId: 'p1', quantity: 2, clientId: 'c1' }),
    ).resolves.toEqual({
      cartId: 'cart1',
      productId: 'p1',
      quantity: 2,
      status: 'added',
    });
    expect(cartService.addItem).toHaveBeenCalledWith(
      'c1',
      { productId: 'p1', quantity: 2 },
      LanguageCode.FR,
    );
  });

  it('recommendations returns only id/name and max 3 items', async () => {
    recommendationService.findMyRecommendations.mockResolvedValueOnce({
      nodes: Array.from({ length: 4 }, (_, index) => ({
        product: {
          id: `p${index}`,
          productDisplayName: {
            translations: [
              { language: LanguageCode.FR, text: `Produit ${index}` },
            ],
          },
        },
      })),
    });

    const response = await service.getRecommendations({ clientId: 'c1' });

    expect(response.products).toHaveLength(3);
    expect(response.products[0]).toEqual({ id: 'p0', name: 'Produit 0' });
    expect(Object.keys(response.products[0])).toEqual(['id', 'name']);
  });

  it('RecommendationService can be injected by InternalAiModule', () => {
    const internalAiImports = Reflect.getMetadata(
      MODULE_METADATA.IMPORTS,
      InternalAiModule,
    );
    const recommendationExports = Reflect.getMetadata(
      MODULE_METADATA.EXPORTS,
      RecommendationModule,
    );

    expect(internalAiImports).toContain(RecommendationModule);
    expect(recommendationExports).toContain(RecommendationService);
  });

  function getSearchContainsTerms(): string[] {
    const call = databaseService.product.findMany.mock.calls
      .map(([args]) => args)
      .reverse()
      .find((args) => args.where?.OR);

    return call.where.OR.map(
      (condition: {
        displayNameKey: {
          translations: { some: { text: { contains: string } } };
        };
      }) => condition.displayNameKey.translations.some.text.contains,
    );
  }
});

function product(id: string, name: string) {
  return {
    id,
    displayNameKey: {
      translations: [{ language: LanguageCode.FR, text: name }],
    },
  };
}
