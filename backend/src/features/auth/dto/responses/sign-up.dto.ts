/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                            Sign Up Response DTO                            */
/* -------------------------------------------------------------------------- */
export class SignUpResponseDto {
  @ApiProperty({
    type: 'string',
    description: 'JWT verification token for PIN verification',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  verificationToken!: string;
  @ApiProperty({
    type: 'object',
    description: 'User profile information',
    properties: {
      id: { type: 'string', example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11' },
      username: { type: 'string', example: 'meriam' },
      phoneNumber: { type: 'string', example: '+21612345678' },
      shopName: { type: 'string', example: 'MaBoutique' },
      isVerified: { type: 'boolean', example: false },
    },
  })
  user!: {
    id: string;
    username: string;
    isVerified: boolean;
    profile: {
      phoneNumber: string;
      shopName: string;
    };
  };
}
