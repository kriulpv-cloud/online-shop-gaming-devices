/**
 * Сервис управления товарами
 * Бизнес-логика для работы с товарами и избранным
 * Автор: А.С. Испирян
 */

import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductFiltersDto } from './dto/product-filters.dto';

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Создание нового товара
   * @param data - Данные товара
   * @returns Созданный товар
   */
  async createProduct(data: CreateProductDto) {
    return await this.prisma.product.create({
      data: {
        name: data.name,
        description: data.description,
        price: typeof data.price === 'string' ? parseFloat(data.price) : data.price,
        category: data.category,
        stock: data.stock,
        specifications: data.specifications,
        images: data.images,
        createdAt: new Date(),
        createdBy: {
          id: parseInt(data.createdBy.id, 10),
          name: data.createdBy.name,
        },
      },
    });
  }

  /**
   * Получение всех товаров с фильтрацией
   * @param filters - Параметры фильтрации
   * @returns Массив товаров
   */
  async getAllProducts(filters: ProductFiltersDto) {
    this.logger.debug('Получены фильтры:', filters);

    const { category, search, minPrice, maxPrice, sortBy, sortOrder } = filters;

    // Формирование условий фильтрации
    const whereConditions: any = {};

    if (category && category !== 'all-categories') {
      this.logger.debug('Применение фильтра категории:', category);
      whereConditions.category = category;
    }

    if (search) {
      this.logger.debug('Применение поискового фильтра:', search);
      whereConditions.name = {
        contains: search.trim(),
        mode: 'insensitive',
      };
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      whereConditions.price = {};
      if (minPrice !== undefined) {
        this.logger.debug('Применение фильтра минимальной цены:', minPrice);
        whereConditions.price.gte = minPrice;
      }
      if (maxPrice !== undefined) {
        this.logger.debug('Применение фильтра максимальной цены:', maxPrice);
        whereConditions.price.lte = maxPrice;
      }
    }

    // Формирование параметров сортировки
    const orderBy: Record<string, 'asc' | 'desc'> = {};
    if (sortBy && sortOrder) {
      this.logger.debug('Применение сортировки:', { sortBy, sortOrder });
      orderBy[sortBy] = sortOrder;
    }

    this.logger.debug('Финальные условия запроса:', { whereConditions, orderBy });

    try {
      const products = await this.prisma.product.findMany({
        where: whereConditions,
        orderBy: Object.keys(orderBy).length > 0 ? orderBy : undefined,
      });
      return products;
    } catch (error) {
      this.logger.error('Ошибка при получении товаров:', error);
      throw error;
    }
  }

  /**
   * Получение товара по ID
   * @param id - ID товара
   * @returns Товар
   */
  async getProductByID(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException('Товар не найден');
    }

    return product;
  }

  /**
   * Добавление товара в избранное
   * @param productId - ID товара
   * @param userId - ID пользователя
   * @returns Сообщение об успехе
   */
  async addToFavorites(productId: string, userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: parseInt(userId, 10) },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    const existingFavorite = await this.prisma.favoriteProduct.findUnique({
      where: {
        userId_productId: {
          userId: parseInt(userId, 10),
          productId: productId,
        },
      },
    });

    if (existingFavorite) {
      throw new Error('Товар уже в избранном');
    }

    await this.prisma.favoriteProduct.create({
      data: {
        userId: parseInt(userId, 10),
        productId: productId,
      },
    });

    return { message: 'Товар добавлен в избранное' };
  }

  /**
   * Удаление товара из избранного
   * @param productId - ID товара
   * @param userId - ID пользователя
   * @returns Сообщение об успехе
   */
  async removeFromFavorites(productId: string, userId: string) {
    const favorite = await this.prisma.favoriteProduct.findUnique({
      where: {
        userId_productId: {
          userId: parseInt(userId, 10),
          productId: productId,
        },
      },
    });

    if (!favorite) {
      throw new NotFoundException('Товар не найден в избранном');
    }

    await this.prisma.favoriteProduct.delete({
      where: { id: favorite.id },
    });

    return { message: 'Товар удален из избранного' };
  }

  /**
   * Получение избранных товаров пользователя
   * @param userId - ID пользователя
   * @returns Массив избранных товаров
   */
  async getUserFavorites(userId: string) {
    const favorites = await this.prisma.favoriteProduct.findMany({
      where: { userId: parseInt(userId, 10) },
      include: { product: true },
    });

    return favorites.map((favorite) => favorite.product);
  }

  /**
   * Получение всех товаров для администратора
   * @returns Массив всех товаров
   */
  async getAllProductsForAdmin() {
    return await this.prisma.product.findMany({});
  }
}
