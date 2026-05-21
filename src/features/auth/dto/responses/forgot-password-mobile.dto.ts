/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                     Forgot Password Mobile Response DTO                    */
/* -------------------------------------------------------------------------- */
export class MobileForgotPasswordResponseDto {
  @ApiProperty({ example: true })
  pinCodeIsSent!: boolean;
  @ApiProperty({ example: 'verification_token_example' })
  verificationToken!: string;
}
