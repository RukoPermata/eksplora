import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import { TourismItemStatus, TourismItemType, UserRoleCode } from '@prisma/client';

export class UpsertTourismDto {
  @IsString()
  @MinLength(2)
  title!: string;

  @IsEnum(TourismItemType)
  itemType!: TourismItemType;

  @IsString()
  categorySlug!: string;

  @IsString()
  districtSlug!: string;

  @IsString()
  @MinLength(5)
  summary!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  priceMin!: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  priceMax!: number;

  @IsString()
  priceUnit!: string;

  @IsOptional()
  @IsString()
  operatingHours?: string | null;

  @IsOptional()
  @IsString()
  contactPhone?: string | null;

  @IsOptional()
  @IsString()
  contactWebsite?: string | null;

  @IsOptional()
  @IsString()
  imageUrl?: string | null;

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @IsEnum(TourismItemStatus)
  status!: TourismItemStatus;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  facilitySlugs?: string[];
}

export class CreateAdminUserDto {
  @IsString()
  @MinLength(2)
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsEnum(UserRoleCode)
  role!: UserRoleCode;
}

export class UpdateAdminUserDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @IsOptional()
  @IsEnum(UserRoleCode)
  role?: UserRoleCode;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
