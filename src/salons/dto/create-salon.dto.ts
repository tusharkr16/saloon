import {
  IsString, IsNumber, IsBoolean, IsOptional, IsArray,
  ValidateNested, Min, Max, IsUrl,
} from 'class-validator';
import { Type } from 'class-transformer';

export class HourDto {
  @IsString()
  day: string;

  @IsString()
  time: string;
}

export class CreateSalonDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  badge?: string;

  @IsOptional()
  @IsString()
  tagline?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(5)
  rating?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  reviewCount?: number;

  @IsString()
  area: string;

  @IsOptional()
  @IsString()
  distance?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsString()
  image: string;

  @IsOptional()
  @IsString()
  about?: string;

  @IsOptional()
  @IsString()
  nextSlot?: string;

  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  categories?: string[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => HourDto)
  hours?: HourDto[];

  @IsOptional()
  @IsString()
  operatorPhone?: string;
}
