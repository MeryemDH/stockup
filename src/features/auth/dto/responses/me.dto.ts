/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                              Me Response DTO                              */
/* --------------------------------------------------------------------------*/
export class GetMeResponseDto {
  @ApiProperty({
    type: 'string',
    description: 'User UUID',
    example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  })
  id!: string;

  @ApiProperty({
    type: 'string',
    description: 'Username',
    example: 'meriam',
  })
  username!: string;

  @ApiProperty({
    type: 'boolean',
    description: 'Verification status',
    example: false,
  })
  isVerified!: boolean;

  @ApiProperty({
    type: 'object',
    description: 'User profile information',
    properties: {
      phoneNumber: { type: 'string', example: '+21612345678' },
      shopName: { type: 'string', example: 'MaBoutique' },
      address: { type: 'string', example: 'Sfax, Tunisia' },
      city: { type: 'string', example: 'Sfax' },
      postalCode: { type: 'string', example: '3000' },
      mapsUrl: { type: 'string', example: 'https://www.google.com/maps' },
    },
  })
  profile!: {
    phoneNumber: string;
    shopName: string;
    address: string;
    city: string;
    postalCode: string;
    mapsUrl: string;
  };
}
