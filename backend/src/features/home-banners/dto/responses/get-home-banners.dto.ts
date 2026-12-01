import { ApiProperty } from '@nestjs/swagger';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { HomeBannerDto } from './home-banner.dto';

export class GetHomeBannersResponseDto extends PaginatedResponseDto<HomeBannerDto> {
  @ApiProperty({ type: [HomeBannerDto] })
  declare nodes: HomeBannerDto[];
}
