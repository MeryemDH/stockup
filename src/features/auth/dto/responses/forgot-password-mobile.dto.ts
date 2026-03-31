import { ApiProperty } from '@nestjs/swagger';

export class MobileForgotPasswordResponseDto {
  @ApiProperty({ example: true })
  pinCodeIsSent: boolean;
  @ApiProperty({ example: 'verification_token_example' })
  verificationToken: string;
}
