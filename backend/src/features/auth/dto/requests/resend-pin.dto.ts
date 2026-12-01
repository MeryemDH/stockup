/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

/* -------------------------------------------------------------------------- */
/*                            Resend Pin Body DTO                            */
/* -------------------------------------------------------------------------- */
export class ResendPinBodyDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'Verification token received from sign-up',
  })
  @IsNotEmpty({ message: 'Verification token is required' })
  @IsString()
  verificationToken!: string;

  @ApiProperty({
    example: 'signup',
    description:
      "Flow for which the pin is being resent, either 'signup' or 'forgot-password'",
  })
  @IsString()
  @IsNotEmpty({ message: 'Flow is required' })
  flow!: 'signup' | 'forgot-password';
}
