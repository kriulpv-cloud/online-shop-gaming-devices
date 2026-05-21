/**
 * DTO для фильтрации товаров
 * Параметры поиска и сортировки товаров
 * Автор: А.С. Испирян
 */

import { IsOptional, IsString, IsNumber, IsEnum } from 'class-validator';

export class ProductFiltersDto {
  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsNumber()
  minPrice?: number;

  @IsOptional()
  @IsNumber()
  maxPrice?: number;

  @IsOptional()
  @IsString()
  sortBy?: string;

  @IsOptional()
  @IsEnum(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc';
}
