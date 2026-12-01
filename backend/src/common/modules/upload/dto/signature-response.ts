/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                             Signature Response DTO                         */
/* -------------------------------------------------------------------------- */
export class SignatureResponseDto {
  @ApiProperty()
  signature!: string;

  @ApiProperty()
  timestamp!: number;

  @ApiPropertyOptional()
  upload_preset?: string;
}
