/************************************************************************** */
/*                                Dependencies                              */
/* **************************************************************************/
import {
  IsNotEmpty,
  IsString,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PASSWORD_REGEX, VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                            Reset Password DTO                              */
/* -------------------------------------------------------------------------- */
export class ResetPasswordBodyDto {
  @ApiProperty({
    description:
      'The raw reset token received in the email link (query param).',
    example: 'a3f2c1...',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.resetToken.required })
  resetPasswordToken!: string;

  @ApiProperty({
    description: 'The new password. Minimum 8 characters.',
    example: 'Sup3rS3cur3!',
  })
  @ApiProperty({ example: 'NewPassword123!' })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.password.required })
  @MinLength(8, { message: VALIDATION_MESSAGES.password.minLength })
  @MaxLength(50, { message: VALIDATION_MESSAGES.password.maxLength })
  @Matches(PASSWORD_REGEX, { message: VALIDATION_MESSAGES.password.weak })
  newPassword!: string;
}
