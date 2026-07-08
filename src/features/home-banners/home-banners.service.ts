import { Injectable, Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AppException } from 'src/common/exceptions/app.exception';
import { UploadService } from 'src/common/modules/upload/upload.service';
import { DatabaseService } from 'src/database/database.service';
import { ERRORS } from 'src/utils/constants';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { HomeBannerTargetType } from 'src/utils/enums';
import { CreateHomeBannerDto } from './dto/requests/create-home-banner.dto';
import { DeleteHomeBannersDto } from './dto/requests/delete-home-banners.dto';
import { GetHomeBannersDto } from './dto/requests/get-home-banners.dto';
import { UpdateHomeBannerDto } from './dto/requests/update-home-banner.dto';
import { ValidateHomeBannerDto } from './dto/requests/validate-home-banner.dto';
import { GetHomeBannersResponseDto } from './dto/responses/get-home-banners.dto';
import { GetMobileHomeBannersResponseDto } from './dto/responses/get-mobile-home-banners.dto';
import { HomeBannerDto } from './dto/responses/home-banner.dto';

@Injectable()
export class HomeBannersService {
  private readonly logger = new Logger(HomeBannersService.name);

  constructor(
    private readonly db: DatabaseService,
    private readonly uploadService: UploadService,
  ) {}

  async create(
    dto: CreateHomeBannerDto,
    userId: string,
  ): Promise<HomeBannerDto> {
    this.validateDateWindow(dto.startAt, dto.endAt);
    const targetType = dto.targetType ?? HomeBannerTargetType.NONE;
    const targetValue = await this.validateTarget(targetType, dto.targetValue);

    const banner = await this.db.homeBanner.create({
      data: {
        title: dto.title,
        imageUrl: dto.imageUrl,
        imagePublicId: dto.imagePublicId ?? null,
        isActive: dto.isActive ?? true,
        displayOrder: dto.displayOrder ?? 0,
        startAt: dto.startAt ? new Date(dto.startAt) : null,
        endAt: dto.endAt ? new Date(dto.endAt) : null,
        targetType,
        targetValue,
        createdById: userId,
        updatedById: userId,
      },
    });

    return this.format(banner);
  }

  async findAll(query: GetHomeBannersDto): Promise<GetHomeBannersResponseDto> {
    const { page, limit, search, isActive } = query;
    const where: Prisma.HomeBannerWhereInput = {
      ...(isActive !== undefined && { isActive }),
      ...(search && {
        title: { contains: search, mode: 'insensitive' },
      }),
    };

    const [total, banners] = await Promise.all([
      this.db.homeBanner.count({ where }),
      this.db.homeBanner.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
      }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, total),
      nodes: banners.map((banner) => this.format(banner)),
    };
  }

  async findMobile(): Promise<GetMobileHomeBannersResponseDto> {
    const now = new Date();
    const banners = await this.db.homeBanner.findMany({
      where: {
        isActive: true,
        AND: [
          { OR: [{ startAt: null }, { startAt: { lte: now } }] },
          { OR: [{ endAt: null }, { endAt: { gte: now } }] },
        ],
      },
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
    });

    return { nodes: banners.map((banner) => this.format(banner)) };
  }

  async validate(dto: ValidateHomeBannerDto): Promise<{ valid: boolean }> {
    this.validateDateWindow(dto.startAt, dto.endAt);
    await this.validateTarget(
      dto.targetType ?? HomeBannerTargetType.NONE,
      dto.targetValue,
    );

    return { valid: true };
  }

  async update(
    id: string,
    dto: UpdateHomeBannerDto,
    userId: string,
  ): Promise<HomeBannerDto> {
    const existing = await this.db.homeBanner.findUnique({ where: { id } });
    if (!existing) throw new AppException(ERRORS.homeBanner.notFound);

    this.validateDateWindow(
      dto.startAt ?? existing.startAt?.toISOString(),
      dto.endAt ?? existing.endAt?.toISOString(),
    );
    const targetType = dto.targetType ?? existing.targetType;
    const targetValue = await this.validateTarget(
      targetType,
      dto.targetValue ?? existing.targetValue ?? undefined,
    );

    const updated = await this.db.homeBanner.update({
      where: { id },
      data: {
        ...(dto.title !== undefined && { title: dto.title }),
        ...(dto.imageUrl !== undefined && { imageUrl: dto.imageUrl }),
        ...(dto.imagePublicId !== undefined && {
          imagePublicId: dto.imagePublicId || null,
        }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
        ...(dto.displayOrder !== undefined && {
          displayOrder: dto.displayOrder,
        }),
        ...(dto.startAt !== undefined && {
          startAt: dto.startAt ? new Date(dto.startAt) : null,
        }),
        ...(dto.endAt !== undefined && {
          endAt: dto.endAt ? new Date(dto.endAt) : null,
        }),
        ...(dto.targetType !== undefined && { targetType }),
        targetValue,
        updatedById: userId,
      },
    });

    if (
      dto.imagePublicId !== undefined &&
      existing.imagePublicId &&
      dto.imagePublicId !== existing.imagePublicId
    ) {
      await this.cleanupImage(existing.imagePublicId);
    }

    return this.format(updated);
  }

  async delete(dto: DeleteHomeBannersDto): Promise<{ deletedCount: number }> {
    const existing = await this.db.homeBanner.findMany({
      where: { id: { in: dto.bannerIds } },
      select: { imagePublicId: true },
    });
    if (existing.length !== dto.bannerIds.length) {
      throw new AppException(ERRORS.homeBanner.notFound);
    }

    const result = await this.db.homeBanner.deleteMany({
      where: { id: { in: dto.bannerIds } },
    });

    await Promise.all(
      existing
        .map((banner) => banner.imagePublicId)
        .filter((publicId): publicId is string => Boolean(publicId))
        .map((publicId) => this.cleanupImage(publicId)),
    );

    return { deletedCount: result.count };
  }

  private validateDateWindow(startAt?: string, endAt?: string): void {
    if (!startAt || !endAt) return;
    if (new Date(startAt) > new Date(endAt)) {
      throw new AppException(ERRORS.homeBanner.invalidDates);
    }
  }

  private async validateTarget(
    targetType: HomeBannerTargetType,
    targetValue?: string,
  ): Promise<string | null> {
    if (targetType === HomeBannerTargetType.NONE) return null;

    const normalizedTargetValue = targetValue?.trim();
    if (!normalizedTargetValue) {
      throw new AppException(ERRORS.homeBanner.targetValueRequired);
    }

    if (targetType === HomeBannerTargetType.URL) {
      this.validateUrlTarget(normalizedTargetValue);
      return normalizedTargetValue;
    }

    if (targetType === HomeBannerTargetType.PRODUCT) {
      const product = await this.db.product.findFirst({
        where: {
          id: normalizedTargetValue,
          deletedAt: null,
          isActive: true,
        },
        select: { id: true },
      });
      if (!product) throw new AppException(ERRORS.homeBanner.productNotFound);
      return normalizedTargetValue;
    }

    if (targetType === HomeBannerTargetType.CATEGORY) {
      const category = await this.db.category.findFirst({
        where: {
          id: normalizedTargetValue,
          isActive: true,
        },
        select: { id: true },
      });
      if (!category) throw new AppException(ERRORS.homeBanner.categoryNotFound);
      return normalizedTargetValue;
    }

    return normalizedTargetValue;
  }

  private validateUrlTarget(targetValue: string): void {
    try {
      const url = new URL(targetValue);
      if (!['http:', 'https:'].includes(url.protocol)) {
        throw new Error('Unsupported protocol');
      }
    } catch {
      throw new AppException(ERRORS.homeBanner.invalidTargetUrl);
    }
  }

  private async cleanupImage(publicId: string): Promise<void> {
    try {
      await this.uploadService.deleteImage(publicId);
    } catch (error) {
      this.logger.warn(
        `Failed to delete Cloudinary image "${publicId}": ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  }

  private format(banner: {
    id: string;
    title: string;
    imageUrl: string;
    imagePublicId: string | null;
    isActive: boolean;
    displayOrder: number;
    startAt: Date | null;
    endAt: Date | null;
    targetType: HomeBannerTargetType;
    targetValue: string | null;
    createdAt: Date;
    updatedAt: Date;
  }): HomeBannerDto {
    return {
      id: banner.id,
      title: banner.title,
      imageUrl: banner.imageUrl,
      imagePublicId: banner.imagePublicId,
      isActive: banner.isActive,
      displayOrder: banner.displayOrder,
      startAt: banner.startAt,
      endAt: banner.endAt,
      targetType: banner.targetType,
      targetValue: banner.targetValue,
      createdAt: banner.createdAt,
      updatedAt: banner.updatedAt,
    };
  }
}
