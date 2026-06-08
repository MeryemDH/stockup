/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiPropertyOptional, PickType } from '@nestjs/swagger';
import { IsOptional, IsString, Matches } from 'class-validator';
import { GetMobileQueryDto } from 'src/common/dto/requests/get-mobile-querry.dto';

/* -------------------------------------------------------------------------- */
/*                         Analytics Cursor Query DTO                         */
/* -------------------------------------------------------------------------- */
export class AnalyticsCursorQueryDto extends PickType(GetMobileQueryDto, [
  'cursor',
  'limit',
]) {
  @ApiPropertyOptional({
    description: 'Date filter in YYYYMMDD format',
    example: '20260607',
  })
  @IsOptional()
  @IsString()
  @Matches(/^\d{8}$/, { message: 'date must be in YYYYMMDD format' })
  date?: string;
}
