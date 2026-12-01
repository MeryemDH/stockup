/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                          Mobile Sign-Out Body DTO                          */
/* -------------------------------------------------------------------------- */
export class MobileSignOutDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'Refresh token to revoke',
  })
  @IsNotEmpty()
  @IsString()
  refreshToken!: string;

  @ApiProperty({
    example: 'eGMKN04DTfaX...',
    description: 'FCM device token to deactivate',
    required: false,
  })
  @IsOptional()
  @IsString()
  deviceToken?: string;
}
