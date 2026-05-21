/**
 * DTO для создания товара
 * Валидация данных при добавлении нового товара
 * Автор: А.С. Испирян
 */

import { IsNotEmpty, IsString, IsNumber, IsArray, IsObject, Min } from 'class-validator';

export class CreateProductDto {
  @IsString({ message: 'Название должно быть строкой' })
  @IsNotEmpty({ message: 'Название обязательно' })
  name: string;

  @IsString({ message: 'Описание должно быть строкой' })
  @IsNotEmpty({ message: 'Описание обязательно' })
  description: string;

  @IsNumber({}, { message: 'Цена должна быть числом' })
  @Min(0, { message: 'Цена не может быть отрицательной' })
  price: number;

  @IsString({ message: 'Категория должна быть строкой' })
  @IsNotEmpty({ message: 'Категория обязательна' })
  category: string;

  @IsNumber({}, { message: 'Количество должно быть числом' })
  @Min(0, { message: 'Количество не может быть отрицательным' })
  stock: number;

  @IsObject({ message: 'Характеристики должны быть объектом' })
  specifications: Record<string, any>;

  @IsArray({ message: 'Изображения должны быть массивом' })
  images: string[];

  @IsObject({ message: 'Информация о создателе должна быть объектом' })
  createdBy: {
    id: string;
    name: string;
  };
}
