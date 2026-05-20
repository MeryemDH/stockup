<<<<<<< HEAD
/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           User Response DTO                                */
/* -------------------------------------------------------------------------- */
export class UserResponse {
=======
import { ApiProperty } from '@nestjs/swagger';

export class UserMapperResponse {
>>>>>>> origin/main
  @ApiProperty({
    type: 'string',
    format: 'cuid',
    description: 'User UUID',
    example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  })
  id: string;

  @ApiProperty({
    type: 'string',
    description: 'Username',
  })
  username: string;

  @ApiProperty({
    type: 'string',
    description: 'User role',
    example: 'user',
  })
  role: string;

  @ApiProperty({
    type: 'string',
    description: 'User email address',
    example: 'user@example.com',
  })
  email: string;

  @ApiProperty({
    type: 'boolean',
    description: 'Verification status',
    example: false,
  })
  isVerified: boolean;

  @ApiProperty({
    type: 'string',
    description: 'Account status',
    example: 'active',
  })
  accountStatus: string;

  @ApiProperty({
    type: 'string',
    format: 'date-time',
    description: 'Account creation date',
  })
  createdAt: Date;

  @ApiProperty({
    type: 'string',
    format: 'date-time',
    description: 'Account last update date',
  })
  updatedAt: Date;
}
