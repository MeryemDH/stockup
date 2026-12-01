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
  verificationToken: string;
}
