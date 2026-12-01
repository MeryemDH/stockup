// dto/requests/update-verification-status.dto.ts
import { LegalVerificationStatus } from 'src/utils/enums';
import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateVerificationStatusDto {
  @ApiProperty({
    description: 'The new legal verification status of the customer',
    enum: LegalVerificationStatus,
  })
  @IsEnum(LegalVerificationStatus)
  legalVerificationStatus: LegalVerificationStatus;
}
