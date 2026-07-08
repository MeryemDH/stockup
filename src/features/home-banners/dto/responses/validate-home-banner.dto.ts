import { ApiProperty } from '@nestjs/swagger';

export class ValidateHomeBannerResponseDto {
  @ApiProperty({ example: true })
  valid!: boolean;
}
