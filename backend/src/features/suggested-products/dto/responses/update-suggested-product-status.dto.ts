/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/* ************************************************************************ */
/*                                   DTO                                    */
/* ************************************************************************ */
export class UpdateSuggestedProductStatusResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  isRead!: boolean;

  @ApiPropertyOptional({ nullable: true })
  readAt!: Date | null;

  @ApiProperty()
  isDone!: boolean;

  @ApiPropertyOptional({ nullable: true })
  doneAt!: Date | null;

  @ApiProperty()
  updatedAt!: Date;
}
