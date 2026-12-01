/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { IsEnum, IsOptional } from 'class-validator';
import { AccountStatus, Role } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                         Update Internal User DTO                         */
/* -------------------------------------------------------------------------- */
export class UpdateInternalUserBodyDto {
  @ApiProperty({ enum: ['ADMIN', 'SUPPORT'] })
  @IsEnum(Role)
  @IsOptional()
  role!: Role;

  @ApiProperty({ enum: ['ACTIVE', 'INACTIVE'] })
  @IsEnum(AccountStatus)
  @IsOptional()
  accountStatus?: AccountStatus;
}
