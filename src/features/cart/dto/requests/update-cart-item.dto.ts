/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Max, Min, NotEquals } from 'class-validator';

/* --------------------------------------------------------------------------*/
/*                         Update Cart Item Request DTO                      */
/* --------------------------------------------------------------------------*/
export class UpdateCartItemDto {
  @ApiProperty({
    example: 2,
    description: 'Positive to increment, negative to decrement. Cannot be 0.',
    minimum: -100,
    maximum: 100,
  })
  @IsInt()
  @Min(-100)
  @Max(100)
  @NotEquals(0)
  delta!: number;
}
