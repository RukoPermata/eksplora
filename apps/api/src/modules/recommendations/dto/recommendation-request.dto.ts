import { ApiPropertyOptional } from '@nestjs/swagger';
import { TOURISM_ITEM_TYPES, type TourismItemType } from '@eksplora/types';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class RecommendationRequestDto {
  @ApiPropertyOptional({ type: [String], example: ['alam', 'kuliner'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  interests?: string[];

  @ApiPropertyOptional({ enum: TOURISM_ITEM_TYPES, isArray: true })
  @IsOptional()
  @IsArray()
  @IsIn(TOURISM_ITEM_TYPES, { each: true })
  preferredTypes?: TourismItemType[];

  @ApiPropertyOptional({ example: 'all' })
  @IsOptional()
  @IsString()
  districtSlug?: string;

  @ApiPropertyOptional({ example: 150000 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  budgetMax?: number;

  @ApiPropertyOptional({ type: [String], example: ['mushola'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  requiredFacilities?: string[];

  @ApiPropertyOptional({ enum: ['SOLO', 'COUPLE', 'FAMILY', 'GROUP'] })
  @IsOptional()
  @IsIn(['SOLO', 'COUPLE', 'FAMILY', 'GROUP'])
  travelGroup?: 'SOLO' | 'COUPLE' | 'FAMILY' | 'GROUP';

  @ApiPropertyOptional({ maxLength: 300 })
  @IsOptional()
  @IsString()
  @MaxLength(300)
  notes?: string;
}
