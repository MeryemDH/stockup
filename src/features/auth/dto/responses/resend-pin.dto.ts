/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                            Resend Pin Response DTO                    */
/* -------------------------------------------------------------------------- */
export class ResendPinResponseDto {
  @ApiProperty({ example: true })
  pinCodeIsSent!: boolean;

  @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
  verificationToken!: string;
}
