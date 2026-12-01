/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { ProductKpisDto } from './dto/responses/product-kpis.dto';
import { OrderStatus, StockStatus } from '@prisma/client';

import {
  StockRotationItemDto,
  StockRotationResponseDto,
} from './dto/responses/stock-rotation.dto';
import {
  LowStockItemDto,
  StockPanelResponseDto,
} from './dto/responses/stock-panel.dto';
import {
  PopularProductItemDto,
  PopularProductsResponseDto,
} from './dto/responses/popular-products.dto';
import {
  TopProductItemDto,
  TopProductsResponseDto,
} from './dto/responses/top-products.dto';
import {
  DeadStockCursorItemDto,
  DeadStockCursorResponseDto,
} from './dto/responses/dead-stock-cursor.dto';
import { buildCursorResult } from 'src/utils/helpers/build-cursor-result.helper';
import { buildCursorPageInfo } from 'src/utils/helpers/build-page-info.helper';
import {
  StockAlertProductDto,
  StockAlertsResponseDto,
} from './dto/responses/stock-alerts.dto';

/* -------------------------------------------------------------------------- */
/*                              Dashboard Service                              */
/* -------------------------------------------------------------------------- */
@Injectable()
export class ProductDashboardService {
  constructor(private readonly databaseService: DatabaseService) {}

  /* ======================== getProductKpis ======================== */
  async getProductKpis(month: number, year: number): Promise<ProductKpisDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const daysInMonth = new Date(year, month, 0).getDate();

    const now = new Date();
    const sinceLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const regularProduct = {
      isActive: true,
      deletedAt: null,
      categories: { none: { OR: [{ isNew: true }, { isPopular: true }] } },
    };

    const [
      deadStock,
      activeProducts,
      orderItemsThis,
      everDeliveredKpi,
      allActiveForAlerts,
    ] = await Promise.all([
      this.databaseService.product.count({
        where: {
          ...regularProduct,
          orderItems: {
            none: {
              order: {
                is: {
                  status: OrderStatus.DELIVERED,
                  createdAt: { gte: sinceLastMonth },
                },
              },
            },
          },
        },
      }),
      this.databaseService.product.findMany({
        where: regularProduct,
        select: {
          id: true,
          stock: true,
          stockStatus: true,
          lowStockThreshold: true,
          categories: {
            where: { isActive: true, isNew: false, isPopular: false },
            select: { id: true },
          },
        },
      }),
      this.databaseService.orderItem.findMany({
        where: {
          order: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
        },
        select: { productId: true, quantity: true },
      }),
      this.databaseService.orderItem.findMany({
        distinct: ['productId'],
        where: { order: { status: 'DELIVERED' } },
        select: { productId: true },
      }),
      this.databaseService.product.findMany({
        where: { isActive: true, deletedAt: null },
        select: {
          id: true,
          stock: true,
          stockStatus: true,
          lowStockThreshold: true,
        },
      }),
    ]);

    const everSoldIdsKpi = new Set(everDeliveredKpi.map((i) => i.productId));

    const lowStockAlerts = allActiveForAlerts.filter(
      (p) =>
        p.stockStatus === 'LOW_STOCK' &&
        p.stock < p.lowStockThreshold &&
        everSoldIdsKpi.has(p.id),
    ).length;

    const salesByProduct = new Map<string, number>();
    for (const item of orderItemsThis) {
      salesByProduct.set(
        item.productId,
        (salesByProduct.get(item.productId) ?? 0) + item.quantity,
      );
    }

    const categoryStock = new Map<string, { stock: number; sold: number }>();
    for (const product of activeProducts) {
      for (const category of product.categories) {
        const sold = salesByProduct.get(product.id) ?? 0;
        const existing = categoryStock.get(category.id);
        if (existing) {
          existing.stock += product.stock;
          existing.sold += sold;
        } else {
          categoryStock.set(category.id, { stock: product.stock, sold });
        }
      }
    }

    const rotations = Array.from(categoryStock.values())
      .map((cat) => {
        const dailySales = cat.sold / daysInMonth;
        return dailySales > 0 ? Math.round(cat.stock / dailySales) : null;
      })
      .filter((r): r is number => r !== null);

    const avgRotation =
      rotations.length > 0
        ? Math.round(rotations.reduce((s, r) => s + r, 0) / rotations.length)
        : 0;

    return { lowStockAlerts, deadStock, avgRotation };
  }

  /* ======================== getStockRotation ======================== */
  async getStockRotation(
    month: number,
    year: number,
  ): Promise<StockRotationResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const daysInMonth = new Date(year, month, 0).getDate();

    const [activeProducts, orderItems] = await Promise.all([
      this.databaseService.product.findMany({
        where: { isActive: true, deletedAt: null },
        select: {
          id: true,
          stock: true,
          categories: {
            where: { isActive: true, isNew: false, isPopular: false },
            select: {
              id: true,
              displayNameKey: {
                select: {
                  translations: { select: { text: true, language: true } },
                },
              },
            },
          },
        },
      }),
      this.databaseService.orderItem.findMany({
        where: {
          order: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
        },
        select: { productId: true, quantity: true },
      }),
    ]);

    const salesByProduct = new Map<string, number>();
    for (const item of orderItems) {
      salesByProduct.set(
        item.productId,
        (salesByProduct.get(item.productId) ?? 0) + item.quantity,
      );
    }

    const categoryMap = new Map<
      string,
      { name: string; stock: number; sold: number }
    >();
    for (const product of activeProducts) {
      for (const cat of product.categories) {
        const name =
          cat.displayNameKey.translations.find((t) => t.language === 'FR')
            ?.text ??
          cat.displayNameKey.translations.find((t) => t.language === 'EN')
            ?.text ??
          cat.displayNameKey.translations[0]?.text ??
          '—';
        const sold = salesByProduct.get(product.id) ?? 0;
        const existing = categoryMap.get(cat.id);
        if (existing) {
          existing.stock += product.stock;
          existing.sold += sold;
        } else {
          categoryMap.set(cat.id, { name, stock: product.stock, sold });
        }
      }
    }

    const items: StockRotationItemDto[] = Array.from(categoryMap.values())
      .map((cat) => {
        const dailySales = cat.sold / daysInMonth;
        if (dailySales === 0) return null;
        return {
          category: cat.name,
          rotationDays: Math.round(cat.stock / dailySales),
        };
      })
      .filter((item): item is StockRotationItemDto => item !== null)
      .sort((a, b) => a.rotationDays - b.rotationDays);

    return { items };
  }

  /* ======================== getStockPanel ======================== */
  async getStockPanel(): Promise<StockPanelResponseDto> {
    const [allActive, everDelivered] = await Promise.all([
      this.databaseService.product.findMany({
        where: { isActive: true, deletedAt: null },
        select: {
          id: true,
          stock: true,
          stockStatus: true,
          lowStockThreshold: true,
          images: { take: 1, select: { url: true } },
          displayNameKey: {
            select: {
              translations: { select: { text: true, language: true } },
            },
          },
        },
      }),
      this.databaseService.orderItem.findMany({
        distinct: ['productId'],
        where: { order: { status: 'DELIVERED' } },
        select: { productId: true },
      }),
    ]);

    const everSoldIds = new Set(everDelivered.map((i) => i.productId));

    const lowStock: LowStockItemDto[] = allActive
      .filter(
        (p) =>
          p.stockStatus === 'LOW_STOCK' &&
          p.stock < p.lowStockThreshold &&
          everSoldIds.has(p.id),
      )
      .map((p) => ({
        id: p.id,
        name: this.getName(p.displayNameKey.translations),
        stock: p.stock,
        lowStockThreshold: p.lowStockThreshold,
        imageUrl: p.images[0]?.url ?? null,
      }));

    return { lowStock, deadStock: [] };
  }
  /* ======================== getPopularProducts ======================== */
  async getPopularProducts(
    limit: number,
    cursor?: string,
  ): Promise<PopularProductsResponseDto> {
    const getFr = (translations: { text: string; language: string }[]) =>
      translations.find((t) => t.language === 'FR')?.text ?? '—';

    const products = await this.databaseService.product.findMany({
      where: {
        isActive: true,
        deletedAt: null,
        categories: { some: { isPopular: true, isActive: true } },
      },
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: {
        id: true,
        price: true,
        createdAt: true,
        displayNameKey: {
          select: {
            translations: {
              where: { language: 'FR' },
              select: { text: true, language: true },
            },
          },
        },
        images: {
          select: { url: true },
          orderBy: { order: 'asc' },
          take: 1,
        },
        categories: {
          where: { isPopular: true, isActive: true },
          select: {
            displayNameKey: {
              select: {
                translations: {
                  where: { language: 'FR' },
                  select: { text: true, language: true },
                },
              },
            },
          },
          take: 1,
        },
      },
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      products,
      limit,
    );

    const mapped: PopularProductItemDto[] = nodes.map((p) => {
      const cat = p.categories[0];
      return {
        id: p.id,
        name: getFr(p.displayNameKey.translations),
        price: p.price,
        imageUrl: p.images[0]?.url ?? null,
        category: cat ? getFr(cat.displayNameKey.translations) : '—',
      };
    });

    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: mapped,
    };
  }

  /* ======================== getTopProducts ======================== */
  async getTopProducts(
    limit: number,
    month: number,
    year: number,
  ): Promise<TopProductsResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const grouped = await this.databaseService.orderItem.groupBy({
      by: ['productId'],
      where: {
        order: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
        product: { isActive: true, deletedAt: null },
      },
      _sum: { quantity: true, subtotalAfterDiscount: true },
      orderBy: { _sum: { quantity: 'desc' } },
      take: limit,
    });

    if (grouped.length === 0) return { items: [] };

    const productIds = grouped.map((g) => g.productId);

    const products = await this.databaseService.product.findMany({
      where: { id: { in: productIds } },
      select: {
        id: true,
        displayNameKey: {
          select: {
            translations: {
              where: { language: 'FR' },
              select: { text: true, language: true },
            },
          },
        },
        images: { select: { url: true }, orderBy: { order: 'asc' }, take: 1 },
      },
    });

    const productMap = new Map(products.map((p) => [p.id, p]));

    const items: TopProductItemDto[] = grouped
      .filter((g) => productMap.has(g.productId))
      .map((g) => {
        const p = productMap.get(g.productId)!;
        return {
          id: p.id,
          name: this.getName(p.displayNameKey.translations),
          imageUrl: p.images[0]?.url ?? null,
          sales: g._sum.quantity ?? 0,
          revenue: +(g._sum.subtotalAfterDiscount ?? 0).toFixed(2),
        };
      });

    return { items };
  }

  /* ======================== getDeadStock ======================== */
  async getDeadStock(
    limit: number,
    cursor?: string,
  ): Promise<DeadStockCursorResponseDto> {
    const now = new Date();
    const sinceLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const deadWhere = {
      isActive: true,
      deletedAt: null,
      orderItems: {
        none: {
          order: {
            is: {
              status: OrderStatus.DELIVERED,
              createdAt: { gte: sinceLastMonth },
            },
          },
        },
      },
      categories: { none: { OR: [{ isNew: true }, { isPopular: true }] } },
    };

    const [total, rawProducts] = await Promise.all([
      this.databaseService.product.count({ where: deadWhere }),
      this.databaseService.product.findMany({
        where: deadWhere,
        take: limit + 1,
        ...(cursor && { cursor: { id: cursor }, skip: 1 }),
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        select: {
          id: true,
          stock: true,
          displayNameKey: {
            select: {
              translations: {
                where: { language: 'FR' },
                select: { text: true, language: true },
              },
            },
          },
          images: { take: 1, select: { url: true } },
          categories: {
            where: { isActive: true },
            select: {
              displayNameKey: {
                select: {
                  translations: {
                    where: { language: 'FR' },
                    select: { text: true, language: true },
                  },
                },
              },
            },
            take: 1,
          },
        },
      }),
    ]);

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      rawProducts,
      limit,
    );

    if (nodes.length === 0) {
      return { pageInfo: buildCursorPageInfo(null, false), nodes: [], total };
    }

    const lastSales = await this.databaseService.orderItem.findMany({
      where: {
        productId: { in: nodes.map((p) => p.id) },
        order: { status: 'DELIVERED' },
      },
      select: { productId: true, order: { select: { createdAt: true } } },
      orderBy: { order: { createdAt: 'desc' } },
      distinct: ['productId'],
    });

    const lastSaleMap = new Map(
      lastSales.map((ls) => [ls.productId, ls.order.createdAt]),
    );

    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.map((p) => ({
        id: p.id,
        name: this.getName(p.displayNameKey.translations),
        stock: p.stock,
        imageUrl: p.images[0]?.url ?? null,
        lastSaleDate: lastSaleMap.get(p.id) ?? null,
        category: p.categories[0]
          ? this.getName(p.categories[0].displayNameKey.translations)
          : null,
      })),
      total,
    };
  }

  /* ======================== getDeadStockList (no pagination, for agent) ======================== */
  async getDeadStockList(
    month: number,
    year: number,
  ): Promise<DeadStockCursorItemDto[]> {
    const start = new Date(year, month - 1, 1);

    const deadWhere = {
      isActive: true,
      deletedAt: null,
      orderItems: {
        none: {
          order: {
            is: {
              status: OrderStatus.DELIVERED,
              createdAt: { gte: start },
            },
          },
        },
      },
      categories: { none: { OR: [{ isNew: true }, { isPopular: true }] } },
    };

    const rawProducts = await this.databaseService.product.findMany({
      where: deadWhere,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: {
        id: true,
        stock: true,
        displayNameKey: {
          select: {
            translations: {
              where: { language: 'FR' },
              select: { text: true, language: true },
            },
          },
        },
        images: { take: 1, select: { url: true } },
        categories: {
          where: { isActive: true },
          select: {
            displayNameKey: {
              select: {
                translations: {
                  where: { language: 'FR' },
                  select: { text: true, language: true },
                },
              },
            },
          },
          take: 1,
        },
      },
    });

    if (rawProducts.length === 0) return [];

    const lastSales = await this.databaseService.orderItem.findMany({
      where: {
        productId: { in: rawProducts.map((p) => p.id) },
        order: { status: 'DELIVERED' },
      },
      select: { productId: true, order: { select: { createdAt: true } } },
      orderBy: { order: { createdAt: 'desc' } },
      distinct: ['productId'],
    });

    const lastSaleMap = new Map(
      lastSales.map((ls) => [ls.productId, ls.order.createdAt]),
    );

    return rawProducts.map((p) => ({
      id: p.id,
      name: this.getName(p.displayNameKey.translations),
      stock: p.stock,
      imageUrl: p.images[0]?.url ?? null,
      lastSaleDate: lastSaleMap.get(p.id) ?? null,
      category: p.categories[0]
        ? this.getName(p.categories[0].displayNameKey.translations)
        : null,
    }));
  }

  /* ======================== getStockAlerts ======================== */
  async getStockAlerts(): Promise<StockAlertsResponseDto> {
    const products = await this.databaseService.product.findMany({
      where: {
        stockStatus: {
          in: [
            StockStatus.LOW_STOCK,
            StockStatus.OUT_OF_STOCK,
          ] as StockStatus[],
        },
        isActive: true,
      },
      orderBy: [{ stockStatus: 'asc' }, { stock: 'asc' }],
      select: {
        id: true,
        stock: true,
        stockStatus: true,
        images: { take: 1, select: { url: true } },
        displayNameKey: {
          select: { translations: { select: { text: true, language: true } } },
        },
      },
    });

    const mapped: StockAlertProductDto[] = products.map((p) => {
      const name =
        p.displayNameKey.translations.find((t) => t.language === 'FR')?.text ??
        p.displayNameKey.translations.find((t) => t.language === 'EN')?.text ??
        p.displayNameKey.translations[0]?.text ??
        '—';

      return {
        id: p.id,
        name,
        stock: p.stock,
        stockStatus: p.stockStatus as 'LOW_STOCK' | 'OUT_OF_STOCK',
        imageUrl: p.images[0]?.url ?? null,
      };
    });

    const lowStock = mapped.filter(
      (p) => p.stockStatus === StockStatus.LOW_STOCK,
    ).length;
    const outOfStock = mapped.filter(
      (p) => p.stockStatus === StockStatus.OUT_OF_STOCK,
    ).length;

    return {
      totalAlerts: mapped.length,
      lowStock,
      outOfStock,
      products: mapped,
    };
  }

  /* -------------------------------------------------------------------------- */
  /*                              Private Helper                                        */
  /* -------------------------------------------------------------------------- */
  private getName = (translations: { text: string; language: string }[]) =>
    translations.find((t) => t.language === 'FR')?.text ??
    translations.find((t) => t.language === 'EN')?.text ??
    translations[0]?.text ??
    '—';
}
