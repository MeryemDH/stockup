import { ApiProperty } from '@nestjs/swagger';
import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateCustomNotificationDto {
  @ApiProperty({ example: 'Offre spéciale' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  titleFr!: string;

  @ApiProperty({ example: 'Special offer' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  titleEn!: string;

  @ApiProperty({ example: 'عرض خاص' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  titleAr!: string;

  @ApiProperty({
    example: 'Profitez de -20% sur toute la collection.',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  bodyFr?: string;

  @ApiProperty({
    example: 'Enjoy 20% off the entire collection.',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  bodyEn?: string;

  @ApiProperty({
    example: 'استمتع بخصم 20% على المجموعة كاملة.',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  bodyAr?: string;

  @ApiProperty({ example: 'https://cdn.example.com/promo.jpg' })
  @IsNotEmpty()
  @IsUrl()
  imageUrl!: string;

  @ApiProperty({ example: '2026-05-20T09:00:00.000Z' })
  @IsDateString()
  scheduledAt!: string;
}
