/************************************************************************** */
/*                                Dependencies                              */
/* **************************************************************************/
import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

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
  @IsNotEmpty()
  resetPasswordToken: string;

  @ApiProperty({
    description: 'The new password. Minimum 8 characters.',
    example: 'Sup3rS3cur3!',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: 'Password must be at least 8 characters long.' })
  @MaxLength(72, {
    message: 'Password must not exceed 72 characters.',
  })
  newPassword: string;
}
