// dto/requests/update-customer.dto.ts
import { IsOptional, IsString, IsUrl } from 'class-validator';

export class UpdateMeBodyDto {
  @IsOptional()
  @IsString()
  username?: string;

  @IsOptional()
  @IsString()
  shopName?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  postalCode?: string;

  @IsOptional()
  @IsString()
  mapsUrl?: string;

  @IsOptional()
  @IsString()
  @IsUrl()
  nationalIdImageUrl?: string;

  @IsOptional()
  @IsString()
  @IsUrl()
  legalDocumentUrl?: string;
}
