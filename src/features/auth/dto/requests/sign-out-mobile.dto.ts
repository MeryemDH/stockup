/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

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
}
