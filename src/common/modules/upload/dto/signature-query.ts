/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                               Signature Query Dto                          */
/* -------------------------------------------------------------------------- */
export class SignatureQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  upload_preset?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  folder?: string;
<<<<<<< HEAD

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  public_id?: string;
=======
>>>>>>> origin/main
}
