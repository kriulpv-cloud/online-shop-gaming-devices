/**
 * Сервис управления заказами
 * Бизнес-логика для создания и управления заказами
 * Автор: А.С. Испирян
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderStatus } from '@prisma/client';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Создание нового заказа
   * @param createOrderDto - Данные заказа
   * @returns Созданный заказ
   */
  async createOrder(createOrderDto: CreateOrderDto) {
    const { userId, items, total, address, name, email, phone, comment } = createOrderDto;

    // Создание заказа с элементами
    const order = await this.prisma.order.create({
      data: {
        userId,
        total,
        address,
        name,
        email,
        phone,
        comment: comment || '',
        status: OrderStatus.PENDING,
        items: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return order;
  }

  /**
   * Получение всех заказов пользователя
   * @param userId - ID пользователя
   * @returns Массив заказов
   */
  async getUserOrders(userId: number) {
    return await this.prisma.order.findMany({
      where: { userId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Получение всех заказов (для администратора)
   * @returns Массив всех заказов
   */
  async getAllOrders() {
    return await this.prisma.order.findMany({
      include: {
        items: {
          include: {
            product: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Получение заказа по ID
   * @param id - ID заказа
   * @returns Заказ
   */
  async getOrderById(id: number) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        user: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Заказ не найден');
    }

    return order;
  }

  /**
   * Отмена заказа
   * @param id - ID заказа
   * @param userId - ID пользователя
   * @returns Обновленный заказ
   */
  async cancelOrder(id: number, userId: number) {
    const order = await this.prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      throw new NotFoundException('Заказ не найден');
    }

    if (order.userId !== userId) {
      throw new Error('Нет прав для отмены этого заказа');
    }

    return await this.prisma.order.update({
      where: { id },
      data: { status: OrderStatus.CANCELLED },
    });
  }

  /**
   * Обновление статуса заказа (для администратора)
   * @param id - ID заказа
   * @param status - Новый статус
   * @returns Обновленный заказ
   */
  async updateOrderStatus(id: number, status: OrderStatus) {
    return await this.prisma.order.update({
      where: { id },
      data: { status },
    });
  }
}
