/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { PickType } from '@nestjs/swagger';
import { GetMobileQueryDto } from 'src/common/dto/requests/get-mobile-query.dto';

/* -------------------------------------------------------------------------- */
/*                            Get Cart Request DTO                           */
/* -------------------------------------------------------------------------- */
export class GetCartQueryDto extends PickType(GetMobileQueryDto, [
  'cursor',
  'limit',
  'lang',
]) {}
