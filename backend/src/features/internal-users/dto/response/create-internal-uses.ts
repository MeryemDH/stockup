/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { AccountStatus, Role } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                         Create Internal User Response DTO                         */
/* -------------------------------------------------------------------------- */
export class CreateInternalUserResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  username!: string;

  @ApiProperty()
  email!: string;

  @ApiProperty()
  role!: Role;

  @ApiProperty()
  isVerified!: boolean;

  @ApiProperty()
  accountStatus!: AccountStatus;

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;
}
