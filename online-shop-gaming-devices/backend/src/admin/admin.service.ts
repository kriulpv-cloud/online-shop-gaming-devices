/**
 * Сервис администрирования
 * Бизнес-логика для управления администраторами
 * Автор: А.С. Испирян
 */

import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Создание нового администратора
   * @param createAdminDto - Данные администратора
   * @returns Созданный администратор
   */
  async createAdmin(createAdminDto: CreateAdminDto) {
    const { email, password, name, role } = createAdminDto;

    // Проверка существования пользователя
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('Пользователь с таким email уже существует');
    }

    // Хеширование пароля
    const hashedPassword = await bcrypt.hash(password, 10);

    // Создание администратора
    const admin = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role,
      },
    });

    // Удаление пароля из ответа
    const { password: _, ...result } = admin;
    return result;
  }

  /**
   * Получение всех администраторов
   * @returns Массив администраторов
   */
  async getAllAdmins() {
    return await this.prisma.user.findMany({
      where: {
        role: {
          in: ['ADMIN', 'MANAGER', 'SALES_MANAGER', 'CONTENT_MANAGER'],
        },
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true,
        lastActiveAt: true,
      },
    });
  }

  /**
   * Получение всех пользователей
   * @returns Массив всех пользователей
   */
  async getAllUsers() {
    return await this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        phone: true,
        address: true,
        createdAt: true,
        lastActiveAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Получение статистики
   * @returns Статистика системы
   */
  async getStatistics() {
    const totalUsers = await this.prisma.user.count({
      where: { role: 'CLIENT' },
    });

    const totalProducts = await this.prisma.product.count();

    const totalOrders = await this.prisma.order.count();

    const totalRevenue = await this.prisma.order.aggregate({
      _sum: {
        total: true,
      },
      where: {
        status: {
          in: ['DELIVERED', 'SHIPPED'],
        },
      },
    });

    return {
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue: totalRevenue._sum.total || 0,
    };
  }
}
