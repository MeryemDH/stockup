/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AccountStatus } from 'src/utils/enums';
import { ProfileResponseDto } from '../../../../common/dto/responses/profile.response';

/* -------------------------------------------------------------------------- */
/*                         Get Customer Response DTO                          */
/* -------------------------------------------------------------------------- */
export class CustomerResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  username: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  isVerified: boolean;

  @ApiProperty()
  accountStatus: AccountStatus;

  @ApiPropertyOptional({ type: ProfileResponseDto })
  profile?: ProfileResponseDto | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
