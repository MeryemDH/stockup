/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                          Profile Response DTO                             */
/* -------------------------------------------------------------------------- */
export class ProfileResponseDto {
  @ApiProperty()
  id!: string;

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

  @ApiPropertyOptional()
  nationalIdImageUrl?: string;

  @ApiPropertyOptional()
  legalDocumentUrl?: string;

  @ApiPropertyOptional()
  userImageUrl?: string;

  @ApiPropertyOptional()
  legalVerificationStatus?: string;

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;
}
