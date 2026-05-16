import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  MinLength,
  ValidateIf,
} from 'class-validator';

export class CreateCustomNotificationDto {
  @ApiProperty({ example: 'Offre spéciale' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  titleFr: string;

  @ApiProperty({ example: 'عرض خاص' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  titleAr: string;

  @ApiProperty({ example: 'Profitez de -20% sur toute la collection.' })
  @IsString()
  @IsNotEmpty()
  bodyFr: string;

  @ApiProperty({ example: 'استمتع بخصم 20% على المجموعة كاملة.' })
  @IsString()
  @IsNotEmpty()
  bodyAr: string;

  @ApiPropertyOptional({ example: 'https://cdn.example.com/promo.jpg' })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @ApiProperty({ example: '2026-05-20T09:00:00.000Z' })
  @IsDateString()
  scheduledAt: string;
}
