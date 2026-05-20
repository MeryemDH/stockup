<<<<<<< HEAD
/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                          Profile Response DTO                             */
/* -------------------------------------------------------------------------- */
=======
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

>>>>>>> origin/main
export class ProfileResponseDto {
  @ApiProperty()
  id: string;

  @ApiPropertyOptional()
  phoneNumber?: string;

  @ApiPropertyOptional()
  shopName?: string;

  @ApiPropertyOptional()
  address?: string;

  @ApiPropertyOptional()
  city?: string;

  @ApiPropertyOptional()
  postalCode?: string;

  @ApiPropertyOptional()
  mapsUrl?: string;

<<<<<<< HEAD
  @ApiPropertyOptional()
  nationalIdImageUrl?: string;

  @ApiPropertyOptional()
  legalDocumentUrl?: string;

  @ApiPropertyOptional()
  legalVerificationStatus?: string;

=======
>>>>>>> origin/main
  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
