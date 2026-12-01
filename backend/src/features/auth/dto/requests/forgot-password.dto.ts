/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                            Forgot Password DTO                            */
/* -------------------------------------------------------------------------- */
export class ForgotPasswordBodyDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail({}, { message: VALIDATION_MESSAGES.email.invalid })
  @IsNotEmpty({ message: VALIDATION_MESSAGES.email.required })
  email!: string;
}
