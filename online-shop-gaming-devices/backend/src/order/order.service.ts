/**
 * Сервис управления заказами
 * Автор: А.С. Испирян
 */

import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderStatus } from '@prisma/client';

@Injectable()
export class OrderService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Создание нового заказа
   */
  async createOrder(data: CreateOrderDto, userId: number) {
    // Вычисляем общую стоимость заказа
    const total = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Создаем заказ с элементами
    const order = await this.prisma.order.create({
      data: {
        userId,
        status: OrderStatus.PENDING,
        total,
        address: data.address,
        comment: data.comment || null,
        name: data.name,
        email: data.email,
        phone: data.phone,
        items: {
          create: data.items.map((item) => ({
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
   * Отмена заказа
   */
  async cancelOrder(orderId: number, userId: number) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      throw new NotFoundException('Заказ не найден');
    }

    if (order.userId !== userId) {
      throw new ForbiddenException('У вас нет прав на отмену этого заказа');
    }

    if (order.status === OrderStatus.DELIVERED || order.status === OrderStatus.CANCELLED) {
      throw new ForbiddenException('Невозможно отменить заказ с текущим статусом');
    }

    return await this.prisma.order.update({
      where: { id: orderId },
      data: { status: OrderStatus.CANCELLED },
    });
  }
}
