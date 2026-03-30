/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { GetMeResponseDto as User } from './me.dto';

/* -------------------------------------------------------------------------- */
/*                            Sign Up Response DTO                            */
/* -------------------------------------------------------------------------- */
export class SignUpResponseDto {
  @ApiProperty({
    type: 'string',
    description: 'JWT verification token for PIN verification',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  verificationToken: string;
  @ApiProperty({
    type: User,
    description: 'User object with profile information',
  })
  user: User;
}
