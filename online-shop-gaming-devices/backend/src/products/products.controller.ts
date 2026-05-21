/**
 * Контроллер управления товарами
 * Обрабатывает HTTP запросы для работы с товарами
 * Автор: А.С. Испирян
 */

import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductFiltersDto } from './dto/product-filters.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  /**
   * Создание нового товара
   * POST /api/products/create
   * Доступно только администраторам и контент-менеджерам
   */
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.CONTENT_MANAGER)
  @Post('create')
  async createProduct(@Body() createProductDto: CreateProductDto) {
    return this.productsService.createProduct(createProductDto);
  }

  /**
   * Получение всех товаров с фильтрацией
   * GET /api/products/get-all
   * Доступно всем пользователям
   */
  @Get('get-all')
  async getAllProducts(@Query() filters: ProductFiltersDto) {
    return this.productsService.getAllProducts(filters);
  }

  /**
   * Получение товара по ID
   * GET /api/products/get-product/:id
   * Доступно всем пользователям
   */
  @Get('get-product/:id')
  async getProductById(@Param('id') id: string) {
    return this.productsService.getProductByID(id);
  }

  /**
   * Добавление товара в избранное
   * POST /api/products/favorites/:productId
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Post('favorites/:productId')
  async addToFavorites(@Param('productId') productId: string, @Request() req) {
    return this.productsService.addToFavorites(productId, req.user.userId.toString());
  }

  /**
   * Удаление товара из избранного
   * DELETE /api/products/favorites/:productId
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Delete('favorites/:productId')
  async removeFromFavorites(@Param('productId') productId: string, @Request() req) {
    return this.productsService.removeFromFavorites(productId, req.user.userId.toString());
  }

  /**
   * Получение избранных товаров пользователя
   * GET /api/products/favorites
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Get('favorites')
  async getUserFavorites(@Request() req) {
    return this.productsService.getUserFavorites(req.user.userId.toString());
  }

  /**
   * Получение всех товаров для администратора
   * GET /api/products/get-all-products-for-admin
   * Доступно только администраторам
   */
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.CONTENT_MANAGER)
  @Get('get-all-products-for-admin')
  async getAllProductsForAdmin() {
    return this.productsService.getAllProductsForAdmin();
  }
}
