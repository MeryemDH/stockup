/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { UserDto } from 'src/common/dto/requests/user.dto';
import { PickType } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                              Sign In Body DTO                              */
/* -------------------------------------------------------------------------- */

export class SignInBodyDto extends PickType(UserDto, ['email', 'password']) {}
