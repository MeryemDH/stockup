import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
/* -------------------------------------------------------------------------- */
/*                            Profile Response DTO                            */
/* -------------------------------------------------------------------------- */
export class ProfileResponseDto {
  @ApiProperty({
    example: 'clx1a2b3c',
    description: 'Profile unique identifier',
  })
  id: string;

  @ApiProperty({
    example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    description: 'Owner user ID',
    format: 'uuid',
  })
  userId: string;

  @ApiPropertyOptional({
    example: 'John',
    description: 'First name of the user',
    nullable: true,
  })
  firstName?: string | null;

  @ApiPropertyOptional({
    example: 'Doe',
    description: 'Last name of the user',
    nullable: true,
  })
  lastName?: string | null;

  @ApiPropertyOptional({
    example: '+1234567890',
    description: 'Phone number',
    nullable: true,
  })
  phoneNumber?: string | null;

  @ApiPropertyOptional({
    example: '123 Main Street',
    description: 'Street address',
    nullable: true,
  })
  address?: string | null;

  @ApiPropertyOptional({
    example: 'New York',
    description: 'City',
    nullable: true,
  })
  city?: string | null;

  @ApiPropertyOptional({
    example: 'United States',
    description: 'Country',
    nullable: true,
  })
  country?: string | null;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Profile creation date',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Profile last update date',
  })
  updatedAt: Date;
}
