/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { Prisma, Role } from '@prisma/client';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { GetInternalUsersQueryDto } from './dto/requests/get-internal-users';
import { GetInternalUsersResponseDto } from './dto/responses/get-internal-users';
import { InternalUserNode } from './types';
import { AppException } from 'src/common/exceptions/app.exception';
import { CreateInternalUserDto } from './dto/requests/create-internal-users';
import { HashValueHelper } from 'src/utils/helpers/hash-value.helper';
import { ERRORS } from 'src/utils/constants';
import { MailService } from 'src/common/modules/mail/mail.service';
import { UpdateInternalUserBodyDto } from './dto/requests/update-internal-user';
import { DeleteInternalUsersBodyDto } from './dto/requests/delete-internal-users';
import { CreateInternalUserResponseDto } from './dto/responses/create-internal-uses';
import { UpdateInternalUserCredentialsDto } from './dto/requests/update-internal-user-credentials';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import { InternalUsersStatsResponseDto } from './dto/responses/get-internal-users-stats.dto';
import { INTERNAL_USER_DETAILS_SELECT } from './constants/internal-users.selects';

/* --------------------------------------------------------------------------*/
/*                            InternalUsers Service                          */
/* --------------------------------------------------------------------------*/
@Injectable()
export class InternalUsersService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly hashValueHelper: HashValueHelper,
    private readonly mailService: MailService,
  ) {}
  /**************************************findAll************************************** */
  async findAll(
    query: GetInternalUsersQueryDto,
  ): Promise<GetInternalUsersResponseDto> {
    const { page, limit, role, accountStatus, search } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.UserWhereInput = {
      deletedAt: null,
      role: {
        in: ['ADMIN', 'SUPPORT'],
      },
      ...(role !== undefined && { role }),
      ...(accountStatus !== undefined && { accountStatus }),
      ...(search && {
        OR: [
          { email: { contains: search, mode: 'insensitive' } },
          { username: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [users, totalCount] = await Promise.all([
      this.databaseService.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: INTERNAL_USER_DETAILS_SELECT,
      }),
      this.databaseService.user.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: users.map((user) => this.format(user)),
    };
  }

  /**************************************create************************************** */
  async create(
    createInternalUserDto: CreateInternalUserDto,
  ): Promise<CreateInternalUserResponseDto> {
    const { username, email, password, role } = createInternalUserDto;

    // Check if user exists (including soft-deleted)
    const existing = await this.databaseService.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
      select: { id: true, deletedAt: true },
    });

    if (existing) {
      // If soft-deleted, restore and update
      if (existing.deletedAt !== null) {
        const hashedPassword = await this.hashValueHelper.hashValue(password);
        const user = await this.databaseService.user.update({
          where: { id: existing.id },
          data: {
            username,
            email,
            password: hashedPassword,
            role,
            isVerified: true,
            deletedAt: null,
          },
          select: INTERNAL_USER_DETAILS_SELECT,
        });

        await this.mailService.sendCreateInternalUserEmail(
          username,
          email,
          password,
          role,
        );
        return this.format(user);
      }
      throw new AppException(ERRORS.auth.emailIsAlreadyUsed);
    }

    const hashedPassword = await this.hashValueHelper.hashValue(password);
    const user = await this.databaseService.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        role,
        isVerified: true,
      },
      select: INTERNAL_USER_DETAILS_SELECT,
    });

    await this.mailService.sendCreateInternalUserEmail(
      username,
      email,
      password,
      role,
    );
    return this.format(user);
  }

  /**************************************update************************************** */

  async update(
    internalUserId: string,
    updateInternalUserBodyDto: UpdateInternalUserBodyDto,
    callerId: string,
  ): Promise<CreateInternalUserResponseDto> {
    const { role, accountStatus } = updateInternalUserBodyDto;

    if (internalUserId === callerId) {
      throw new AppException(ERRORS.internalUsers.cannotModifySelf);
    }

    const user = await this.databaseService.user.findFirst({
      where: {
        id: internalUserId,
        role: { in: ['ADMIN', 'SUPPORT'] },
        deletedAt: null,
      },
      select: { id: true },
    });

    if (!user) {
      throw new AppException(ERRORS.internalUsers.userNotFound);
    }

    const updatedUser = await this.databaseService.user.update({
      where: { id: internalUserId },
      data: {
        ...(role !== undefined && { role }),
        ...(accountStatus !== undefined && { accountStatus }),
      },
      select: INTERNAL_USER_DETAILS_SELECT,
    });

    return this.format(updatedUser);
  }
  /**************************************delete************************************** */
  async delete(
    deleteInternalUsersBodyDto: DeleteInternalUsersBodyDto,
    callerId: string,
  ): Promise<DeleteResponseDto> {
    const { internalUserIds } = deleteInternalUsersBodyDto;

    if (!internalUserIds.length) {
      return { deletedCount: 0 };
    }

    if (internalUserIds.includes(callerId)) {
      throw new AppException(ERRORS.internalUsers.cannotModifySelf);
    }

    const deletedCount = await this.databaseService.$transaction(async (tx) => {
      const users = await tx.user.findMany({
        where: {
          id: { in: internalUserIds },
          role: { in: [Role.ADMIN, Role.SUPPORT] },
          deletedAt: null,
        },
        select: { id: true },
      });

      if (users.length !== internalUserIds.length) {
        throw new AppException(ERRORS.internalUsers.userIdsNotFound);
      }

      await tx.refreshToken.deleteMany({
        where: { userId: { in: internalUserIds } },
      });

      await tx.resetToken.deleteMany({
        where: { userId: { in: internalUserIds } },
      });

      const { count } = await tx.user.updateMany({
        where: { id: { in: internalUserIds } },
        data: {
          deletedAt: new Date(),
        },
      });

      return count;
    });

    return { deletedCount };
  }

  /**************************************findOne************************************** */
  async findOne(
    internalUserId: string,
  ): Promise<CreateInternalUserResponseDto> {
    const user = await this.databaseService.user.findFirst({
      where: {
        id: internalUserId,
        role: { in: [Role.ADMIN, Role.SUPPORT] },
        deletedAt: null,
      },
      select: INTERNAL_USER_DETAILS_SELECT,
    });

    if (!user) {
      throw new AppException(ERRORS.internalUsers.userNotFound);
    }

    return this.format(user);
  }

  /**************************************updateCredentials************************************** */
  async updateCredentials(
    internalUserId: string,
    dto: UpdateInternalUserCredentialsDto,
  ): Promise<CreateInternalUserResponseDto> {
    const { username, newPassword } = dto;

    const user = await this.databaseService.user.findFirst({
      where: {
        id: internalUserId,
        role: { in: [Role.ADMIN, Role.SUPPORT] },
      },
      select: { id: true },
    });

    if (!user) {
      throw new AppException(ERRORS.internalUsers.userNotFound);
    }

    const updatedUser = await this.databaseService.user.update({
      where: { id: internalUserId },
      data: {
        ...(username && { username }),
        ...(newPassword && {
          password: await this.hashValueHelper.hashValue(newPassword),
          passwordChangedAt: new Date(),
        }),
      },
      select: INTERNAL_USER_DETAILS_SELECT,
    });

    return this.format(updatedUser);
  }

  /**************************************format************************************** */

  private format(user: InternalUserNode): CreateInternalUserResponseDto {
    return {
      id: user.id,
      username: user.username,
      role: user.role,
      isVerified: user.isVerified,
      email: user.email || '',
      accountStatus: user.accountStatus,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  /* ======================== getStats ======================== */
  async getStats(): Promise<InternalUsersStatsResponseDto> {
    const baseWhere = {
      role: { in: [Role.ADMIN, Role.SUPPORT] },
      deletedAt: null,
    };
    const [total, active, admins, support] =
      await this.databaseService.$transaction([
        this.databaseService.user.count({ where: baseWhere }),
        this.databaseService.user.count({
          where: { ...baseWhere, accountStatus: 'ACTIVE' },
        }),
        this.databaseService.user.count({
          where: { role: Role.ADMIN, deletedAt: null },
        }),
        this.databaseService.user.count({
          where: { role: Role.SUPPORT, deletedAt: null },
        }),
      ]);
    return { total, active, admins, support };
  }
}
