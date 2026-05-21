/**
 * Сервис аутентификации
 * Содержит бизнес-логику для регистрации, входа и валидации пользователей
 * Автор: А.С. Испирян
 */

import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { UserRole } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  /**
   * Валидация учетных данных пользователя
   * @param email - Email пользователя
   * @param password - Пароль пользователя
   * @returns Данные пользователя без пароля
   */
  async validateUser(email: string, password: string) {
    // Поиск пользователя по email
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    // Проверка существования пользователя и корректности пароля
    if (user && (await bcrypt.compare(password, user.password))) {
      const { ...result } = user;
      return result;
    }

    throw new UnauthorizedException('Неверный email или пароль');
  }

  /**
   * Вход пользователя в систему
   * @param user - Данные пользователя
   * @returns JWT токен и информация о пользователе
   */
  async login(user: { id: number; email: string; role: string }) {
    // Обновление времени последней активности
    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastActiveAt: new Date() },
    });

    // Создание JWT токена с информацией о пользователе
    const payload = { email: user.email, sub: user.id, role: user.role };

    return Promise.resolve({
      access_token: this.jwtService.sign(payload),
      role: user.role,
      userId: user.id,
    });
  }

  /**
   * Регистрация нового пользователя
   * @param email - Email пользователя
   * @param password - Пароль пользователя
   * @param name - Имя пользователя
   * @param role - Роль пользователя (опционально)
   * @returns JWT токен и информация о пользователе
   */
  async register(email: string, password: string, name: string, role: string) {
    // Проверка существования пользователя с таким email
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('Пользователь с таким email уже существует');
    }

    // Хеширование пароля
    const hashedPassword = await bcrypt.hash(password, 10);

    // Определение роли пользователя
    const userRole = Object.values(UserRole).includes(role as UserRole)
      ? (role as UserRole)
      : UserRole.CLIENT;

    // Создание нового пользователя в базе данных
    const newUser = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role: userRole,
      },
    });

    // Автоматический вход после регистрации
    return this.login(newUser);
  }
}
