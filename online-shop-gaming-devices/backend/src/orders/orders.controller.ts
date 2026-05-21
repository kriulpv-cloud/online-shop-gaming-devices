/**
 * Контроллер управления заказами
 * Обрабатывает HTTP запросы для работы с заказами
 * Автор: А.С. Испирян
 */

import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole, OrderStatus } from '@prisma/client';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  /**
   * Создание нового заказа
   * POST /api/orders/create
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Post('create')
  async createOrder(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.createOrder(createOrderDto);
  }

  /**
   * Получение заказов текущего пользователя
   * GET /api/orders/my-orders
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Get('my-orders')
  async getUserOrders(@Request() req) {
    return this.ordersService.getUserOrders(req.user.userId);
  }

  /**
   * Получение всех заказов (для администратора)
   * GET /api/orders/all
   * Доступно только администраторам и менеджерам
   */
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.SALES_MANAGER)
  @Get('all')
  async getAllOrders() {
    return this.ordersService.getAllOrders();
  }

  /**
   * Получение заказа по ID
   * GET /api/orders/:id
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOrderById(@Param('id') id: string) {
    return this.ordersService.getOrderById(parseInt(id, 10));
  }

  /**
   * Отмена заказа
   * DELETE /api/orders/:id
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async cancelOrder(@Param('id') id: string, @Request() req) {
    return this.ordersService.cancelOrder(parseInt(id, 10), req.user.userId);
  }

  /**
   * Обновление статуса заказа (для администратора)
   * PATCH /api/orders/:id/status
   * Доступно только администраторам и менеджерам
   */
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.SALES_MANAGER)
  @Patch(':id/status')
  async updateOrderStatus(@Param('id') id: string, @Body('status') status: OrderStatus) {
    return this.ordersService.updateOrderStatus(parseInt(id, 10), status);
  }
}
