/**
 * Контроллер управления заказами
 * Автор: А.С. Испирян
 */

import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('api/orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  /**
   * Создание нового заказа
   * POST /api/orders/create
   */
  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  async createOrder(@Body() createOrderDto: CreateOrderDto, @Request() req) {
    return this.orderService.createOrder(createOrderDto, req.user.userId);
  }

  /**
   * Получение всех заказов пользователя
   * GET /api/orders/my-orders
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('my-orders')
  async getUserOrders(@Request() req) {
    return this.orderService.getUserOrders(req.user.userId);
  }

  /**
   * Получение всех заказов (для администратора)
   * GET /api/orders/all
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('all')
  async getAllOrders() {
    return this.orderService.getAllOrders();
  }

  /**
   * Отмена заказа
   * DELETE /api/orders/cancel/:id
   */
  @UseGuards(AuthGuard('jwt'))
  @Delete('cancel/:id')
  async cancelOrder(@Param('id') id: string, @Request() req) {
    return this.orderService.cancelOrder(parseInt(id, 10), req.user.userId);
  }
}
