/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { SignUpResponseDto as User } from './sign-up.dto';

/* -------------------------------------------------------------------------- */
/*                            Sign In Response DTO                            */
/* -------------------------------------------------------------------------- */
export class SignInResponseDto {
  @ApiProperty({ description: 'JWT Access Token — valid 15 min' })
  accessToken: string;

  @ApiProperty({
    type: User,
    description: 'Authenticated user information',
  })
  user: User;
}
