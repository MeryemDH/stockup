/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-custom';
import { Request } from 'express';
import * as bcrypt from 'bcryptjs';
import { DatabaseService } from 'src/database/database.service';
import { AppException } from 'src/common/exceptions/app.exception';
import { DUMMY_HASH, ERRORS } from 'src/utils/constants';
import { checkUserStatus } from 'src/utils/helpers/check-user-status.helper';
import { MobileUser } from 'src/features/auth/types';

/* -------------------------------------------------------------------------- */
/*                                 Local Strategy                            */
/* -------------------------------------------------------------------------- */
@Injectable()
export class MobileLocalStrategy extends PassportStrategy(
  Strategy,
  'mobile-local',
) {
  constructor(private readonly databaseService: DatabaseService) {
    super();
  }

  /**
   * Authenticates a mobile user via phoneNumber + password.
   * phoneNumber lives on Profile, not User — so we join through Profile.
   */
  async validate(req: Request): Promise<MobileUser> {
    const { phoneNumber, password } = req.body as {
      phoneNumber?: string;
      password?: string;
    };

    if (!phoneNumber || !password) {
      throw new AppException(ERRORS.auth.wrongCredentials);
    }

    const profile = await this.databaseService.profile.findUnique({
      where: { phoneNumber },
      include: { user: true },
    });

    const user = profile?.user ?? null;
    const passwordToCheck = user?.password ?? DUMMY_HASH;
    const isPasswordValid = await bcrypt.compare(password, passwordToCheck);

    if (!user || !isPasswordValid) {
      throw new AppException(ERRORS.auth.wrongCredentials);
    }

    checkUserStatus(user.accountStatus);

    if (!user.isVerified) {
      throw new AppException(ERRORS.auth.accountNotVerified);
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _pwd, ...userWithoutPassword } = user;
    return { ...userWithoutPassword, profile };
  }
}
