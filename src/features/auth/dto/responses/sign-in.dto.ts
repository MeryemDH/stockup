/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                            Sign In Response DTO                            */
/* -------------------------------------------------------------------------- */
export class SignInResponseDto {
  @ApiProperty({
    type: 'string',
    description: 'JWT Access Token — valid for 60 minutes',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  accessToken!: string;

  @ApiProperty({
    type: 'object',
    description: 'User object with profile information',
    properties: {
      id: {
        type: 'string',
        description: 'User UUID',
        example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
      },
      username: { type: 'string', description: 'Username' },
      isVerified: {
        type: 'boolean',
        description: 'Verification status',
        example: false,
      },
      email: {
        type: 'string',
        description: 'User email address',
        example: 'user@example.com',
      },
      accountStatus: {
        type: 'string',
      },
      createdAt: {
        type: 'string',
        format: 'date-time',
      },
      updatedAt: {
        type: 'string',
        format: 'date-time',
      },
    },
  })
  user!: {
    id: string;
    username: string;
    isVerified: boolean;
    email: string;
    accountStatus: string;
    createdAt: Date;
    updatedAt: Date;
  };
}
