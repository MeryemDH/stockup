/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { GetMeResponseDto as User } from './me.dto';

/* -------------------------------------------------------------------------- */
/*                          Mobile Sign-In Response DTO                       */
/* -------------------------------------------------------------------------- */

export class MobileSignInResponseDto {
  @ApiProperty()
  accessToken!: string;

  @ApiProperty()
  refreshToken!: string;

  @ApiProperty({ type: () => User })
  user!: User;
}
