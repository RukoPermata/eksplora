import { ApiPropertyOptional } from '@nestjs/swagger';
import { TOURISM_ITEM_TYPES, type TourismItemType } from '@eksplora/types';
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class QueryTourismDto {
  @ApiPropertyOptional({ description: 'Kata kunci pencarian full-text' })
  @IsOptional()
  @IsString()
  q?: string;

  @ApiPropertyOptional({ enum: TOURISM_ITEM_TYPES })
  @IsOptional()
  @IsIn(TOURISM_ITEM_TYPES)
  type?: TourismItemType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  categorySlug?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  districtSlug?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  minPrice?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  maxPrice?: number;

  @ApiPropertyOptional({ description: 'Slug fasilitas dipisahkan koma (mis. mushola,parkir-luas)' })
  @IsOptional()
  @IsString()
  facilities?: string;

  @ApiPropertyOptional({ description: 'Hanya tampilkan item unggulan' })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  featured?: boolean;

  @ApiPropertyOptional({ enum: ['popular', 'rating', 'price_asc'], default: 'popular' })
  @IsOptional()
  @IsIn(['popular', 'rating', 'price_asc'])
  sort?: 'popular' | 'rating' | 'price_asc';

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ default: 24 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}
