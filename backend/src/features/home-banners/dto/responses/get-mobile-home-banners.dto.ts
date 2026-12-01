import { ApiProperty } from '@nestjs/swagger';
import { HomeBannerDto } from './home-banner.dto';

export class GetMobileHomeBannersResponseDto {
  @ApiProperty({ type: [HomeBannerDto] })
  nodes!: HomeBannerDto[];
}
