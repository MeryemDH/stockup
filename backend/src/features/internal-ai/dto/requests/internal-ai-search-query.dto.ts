import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class InternalAiSearchQueryDto {
  @ApiProperty({ example: 'lait' })
  @IsString()
  @IsNotEmpty()
  q!: string;

  @ApiProperty({ required: false, example: 'client-id' })
  @IsOptional()
  @IsString()
  clientId?: string;
}
