/**
 * Guard для проверки ролей пользователя
 * Ограничивает доступ к маршрутам на основе ролей
 * Автор: А.С. Испирян
 */

import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@prisma/client';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  /**
   * Проверка наличия необходимой роли у пользователя
   * @param context - Контекст выполнения запроса
   * @returns true если доступ разрешен, false если запрещен
   */
  canActivate(context: ExecutionContext): boolean {
    // Получение требуемых ролей из метаданных маршрута
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    // Если роли не указаны, доступ разрешен
    if (!requiredRoles) {
      return true;
    }

    // Получение данных пользователя из запроса
    const { user } = context.switchToHttp().getRequest();

    // Проверка наличия хотя бы одной из требуемых ролей
    return requiredRoles.some((role) => user.role === role);
  }
}
