import type { PaginateResponse } from '@shared/types/pagination';

export enum HomeBannerTargetType {
  PRODUCT = 'PRODUCT',
  CATEGORY = 'CATEGORY',
  URL = 'URL',
  NONE = 'NONE'
}

export type HomeBannerNode = {
  id: string;
  title: string;
  imageUrl: string;
  imagePublicId: string | null;
  isActive: boolean;
  displayOrder: number;
  startAt: string | null;
  endAt: string | null;
  targetType: HomeBannerTargetType;
  targetValue: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ApiGetHomeBanners = PaginateResponse<HomeBannerNode>;

export type ApiCreateHomeBanner = { data: HomeBannerNode };
export type ApiUpdateHomeBanner = { data: HomeBannerNode };
export type ApiDeleteHomeBanners = { data: { deletedCount: number } };
