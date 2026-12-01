/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Profile } from '@prisma/client';
import { ProfileResponseDto } from '../dto/responses/profile-response.dto';
import { SafeUser } from 'src/features/auth/types';
import { SignUpResponseDto } from 'src/features/auth/dto/responses/sign-up.dto';

export const UserMapper = (user: SafeUser): SignUpResponseDto => {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    accountStatus: user.accountStatus,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    profile: ProfileMapper(user.profile!),
  };
};
export const ProfileMapper = (profile: Profile): ProfileResponseDto => {
  return {
    id: profile.id,
    userId: profile.userId,
    firstName: profile.firstName ?? null,
    lastName: profile.lastName ?? null,
    phoneNumber: profile.phoneNumber ?? null,
    address: profile.address ?? null,
    city: profile.city ?? null,
    country: profile.country ?? null,
    createdAt: profile.createdAt,
    updatedAt: profile.updatedAt,
  };
};
