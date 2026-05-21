/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { ApiProperty } from '@nestjs/swagger';
/*-------------------------------------------------------------------------- */
/*                            Get Mobile Products                            */
/* -------------------------------------------------------------------------- */
export class MobilePageInfoDto {
  @ApiProperty({
    type: String,
    nullable: true,
    example: 'cmmlvw4ku0002wgv1ymbgds61',
    description:
      'Cursor (id) to pass as ?cursor=... for the next page, or null if none.',
  })
  nextCursor!: string | null;

  @ApiProperty({ type: Boolean })
  hasNextPage!: boolean;
}
export class GetMobileResponseDto<T> {
  @ApiProperty({ type: MobilePageInfoDto })
  pageInfo!: MobilePageInfoDto;

  @ApiProperty({
    isArray: true,
    description: 'List of items for the current page.',
  })
  nodes!: T[];
}
