/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { PASSWORD_REGEX, VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                     Mobile Reset Password Body DTO                         */
/* -------------------------------------------------------------------------- */
export class MobileResetPasswordDto {
  @ApiProperty({ example: 'a1b2c3d4e5f6...' })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.resetToken.required })
  resetPasswordToken!: string;

  @ApiProperty({ example: 'NewPassword123!' })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.password.required })
  @MinLength(8, { message: VALIDATION_MESSAGES.password.minLength })
  @MaxLength(50, { message: VALIDATION_MESSAGES.password.maxLength })
  @Matches(PASSWORD_REGEX, { message: VALIDATION_MESSAGES.password.weak })
  newPassword!: string;
}
