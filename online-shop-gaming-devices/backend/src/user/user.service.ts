/**
 * Сервис управления пользователями
 * Бизнес-логика для работы с профилями пользователей
 * Автор: А.С. Испирян
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Получение данных пользователя
   * @param userId - ID пользователя
   * @returns Данные пользователя
   */
  async getUserData(userId: number) {
    return await this.prisma.user.findUnique({
      where: { id: userId },
    });
  }

  /**
   * Обновление данных пользователя
   * @param userId - ID пользователя
   * @param updatedUserData - Обновленные данные
   * @returns Обновленный пользователь
   */
  async updateUserData(userId: number, updatedUserData: Partial<User>) {
    return await this.prisma.user.update({
      where: { id: userId },
      data: updatedUserData,
    });
  }

  /**
   * Изменение пароля пользователя
   * @param userId - ID пользователя
   * @param newPassword - Новый пароль
   * @param oldPassword - Старый пароль
   * @returns Обновленный пользователь
   */
  async changePassword(userId: number, newPassword: string, oldPassword: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    // Проверка старого пароля
    const isOldPasswordValid = await bcrypt.compare(oldPassword, user.password);
    if (!isOldPasswordValid) {
      throw new Error('Неверный старый пароль');
    }

    // Хеширование нового пароля
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    return await this.prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });
  }

  /**
   * Получение информации о пользователе
   * @param userId - ID пользователя
   * @returns Публичная информация о пользователе
   */
  async getUserInfo(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: parseInt(userId, 10) },
      select: {
        name: true,
        email: true,
        phone: true,
        address: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    return user;
  }

  /**
   * Обновление информации о пользователе
   * @param userId - ID пользователя
   * @param updateUserDto - Данные для обновления
   * @returns Обновленная информация
   */
  async updateUserInfo(userId: number, updateUserDto: UpdateUserDto) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: updateUserDto,
      select: {
        name: true,
        email: true,
        phone: true,
        address: true,
      },
    });

    return user;
  }

  /**
   * Получение заказов пользователя
   * @param userId - ID пользователя
   * @returns Массив заказов
   */
  async getUserOrders(userId: string | number) {
    const orders = await this.prisma.order.findMany({
      where: { userId: parseInt(userId as string, 10) },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return orders;
  }
}
