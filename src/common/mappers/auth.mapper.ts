/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Profile } from '@prisma/client';
import { SafeUser } from 'src/features/auth/types';
import { UserMapperResponse } from '../dto/responses/user-response.dto';

export const UserMapper = (user: SafeUser): UserMapperResponse => {
  return {
    id: user.id,
    username: user.username,
    role: user.role,
    email: user.email || '',
    isVerified: user.isVerified,
    accountStatus: user.accountStatus,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};
export const ProfileMapper = (profile: Profile): Profile => {
  return {
    id: profile.id,
    userId: profile.userId,
    shopName: profile.shopName,
    phoneNumber: profile.phoneNumber,
    address: profile.address,
    city: profile.city,
    postalCode: profile.postalCode,
    mapsUrl: profile.mapsUrl,
    notificationChannel: profile.notificationChannel,
    createdAt: profile.createdAt,
    updatedAt: profile.updatedAt,
  };
};
