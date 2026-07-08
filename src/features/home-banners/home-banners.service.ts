import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AppException } from 'src/common/exceptions/app.exception';
import { DatabaseService } from 'src/database/database.service';
import { ERRORS } from 'src/utils/constants';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { HomeBannerTargetType } from 'src/utils/enums';
import { CreateHomeBannerDto } from './dto/requests/create-home-banner.dto';
import { DeleteHomeBannersDto } from './dto/requests/delete-home-banners.dto';
import { GetHomeBannersDto } from './dto/requests/get-home-banners.dto';
import { UpdateHomeBannerDto } from './dto/requests/update-home-banner.dto';
import { GetHomeBannersResponseDto } from './dto/responses/get-home-banners.dto';
import { GetMobileHomeBannersResponseDto } from './dto/responses/get-mobile-home-banners.dto';
import { HomeBannerDto } from './dto/responses/home-banner.dto';

@Injectable()
export class HomeBannersService {
  constructor(private readonly db: DatabaseService) {}

  async create(
    dto: CreateHomeBannerDto,
    userId: string,
  ): Promise<HomeBannerDto> {
    this.validateDateWindow(dto.startAt, dto.endAt);
    this.validateTarget(dto.targetType, dto.targetValue);

    const banner = await this.db.homeBanner.create({
      data: {
        title: dto.title,
        imageUrl: dto.imageUrl,
        imagePublicId: dto.imagePublicId ?? null,
        isActive: dto.isActive ?? true,
        displayOrder: dto.displayOrder ?? 0,
        startAt: dto.startAt ? new Date(dto.startAt) : null,
        endAt: dto.endAt ? new Date(dto.endAt) : null,
        targetType: dto.targetType ?? HomeBannerTargetType.NONE,
        targetValue: dto.targetValue ?? null,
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
    this.validateTarget(
      dto.targetType ?? existing.targetType,
      dto.targetValue ?? existing.targetValue ?? undefined,
    );

    const targetType = dto.targetType ?? existing.targetType;
    const clearsTarget = targetType === HomeBannerTargetType.NONE;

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
        ...(clearsTarget
          ? { targetValue: null }
          : dto.targetValue !== undefined
            ? { targetValue: dto.targetValue || null }
            : {}),
        updatedById: userId,
      },
    });

    return this.format(updated);
  }

  async delete(dto: DeleteHomeBannersDto): Promise<{ deletedCount: number }> {
    const existing = await this.db.homeBanner.count({
      where: { id: { in: dto.bannerIds } },
    });
    if (existing !== dto.bannerIds.length) {
      throw new AppException(ERRORS.homeBanner.notFound);
    }

    const result = await this.db.homeBanner.deleteMany({
      where: { id: { in: dto.bannerIds } },
    });

    return { deletedCount: result.count };
  }

  private validateDateWindow(startAt?: string, endAt?: string): void {
    if (!startAt || !endAt) return;
    if (new Date(startAt) > new Date(endAt)) {
      throw new AppException(ERRORS.homeBanner.invalidDates);
    }
  }

  private validateTarget(
    targetType?: HomeBannerTargetType,
    targetValue?: string,
  ): void {
    if (!targetType || targetType === HomeBannerTargetType.NONE) return;
    if (!targetValue || targetValue.trim().length === 0) {
      throw new AppException(ERRORS.homeBanner.targetValueRequired);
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
