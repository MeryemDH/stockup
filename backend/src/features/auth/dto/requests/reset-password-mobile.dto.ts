/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                     Mobile Reset Password Body DTO                         */
/* -------------------------------------------------------------------------- */
export class MobileResetPasswordDto {
  @ApiProperty({ example: 'a1b2c3d4e5f6...' })
  @IsString()
  @IsNotEmpty()
  resetToken: string;

  @ApiProperty({ example: 'NewPassword123!' })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  newPassword: string;
}
