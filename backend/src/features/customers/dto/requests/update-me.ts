/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUrl } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                         Update Me Request DTO                            */
/* -------------------------------------------------------------------------- */
export class UpdateMeBodyDto {
  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  username?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  shopName?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  address?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  city?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  postalCode?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  mapsUrl?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  @IsUrl()
  nationalIdImageUrl?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  @IsUrl()
  legalDocumentUrl?: string;

  @ApiPropertyOptional({})
  @IsOptional()
  @IsString()
  @IsUrl()
  userImageUrl?: string;
}
