/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                            Reset Password Response DTO                    */
/* -------------------------------------------------------------------------- */
export class ResetPasswordResponseDto {
  @ApiProperty({ example: true })
  passwordIsReset!: boolean;
}
