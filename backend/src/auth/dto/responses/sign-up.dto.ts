/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { AccountStatus, Role } from 'src/utils/enums';
import { ProfileResponseDto } from 'src/common/dto/responses/profile-response.dto';

/* -------------------------------------------------------------------------- */
/*                            Sign Up Response DTO                            */
/* -------------------------------------------------------------------------- */
export class SignUpResponseDto {
  @ApiProperty({
    example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    description: 'User UUID',
  })
  id: string;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'Email address',
  })
  email: string;

  @ApiProperty({ enum: Role, example: Role.CUSTOMER })
  role: Role;

  @ApiProperty({ enum: AccountStatus, example: AccountStatus.ACTIVE })
  accountStatus: AccountStatus;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Creation date',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2026-03-02T00:00:00.000Z',
    description: 'Update date',
  })
  updatedAt: Date;

  @ApiProperty({
    type: ProfileResponseDto,
    description: 'User profile information',
  })
  profile: ProfileResponseDto;
}
