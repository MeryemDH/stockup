/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                            Forgot Password Response DTO                    */
/* -------------------------------------------------------------------------- */
export class ForgotPasswordResponseDto {
  @ApiProperty({ example: 'user@example.com' })
  email!: string;

  @ApiProperty({ example: true })
  isEmailSent!: boolean;
}
