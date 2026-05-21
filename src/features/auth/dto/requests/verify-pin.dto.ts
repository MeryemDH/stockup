/** ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';
import { PIN_REGEX, VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                            Verify Pin Body DTO                             */
/* -------------------------------------------------------------------------- */

export class VerifyPinBodyDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiJ9...',
    description: 'Verification token received after sign-up',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.verificationToken.required })
  verificationToken!: string;

  @ApiProperty({
    example: '4930',
    description: '4-digit numeric PIN received by SMS',
  })
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.pin.required })
  @Length(4, 4, { message: VALIDATION_MESSAGES.pin.length })
  @Matches(PIN_REGEX, { message: VALIDATION_MESSAGES.pin.invalid })
  pin!: string;
}
