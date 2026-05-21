/**
 * Декоратор для указания требуемых ролей на маршруте
 * Используется совместно с RolesGuard
 * Автор: А.С. Испирян
 */

import { SetMetadata } from '@nestjs/common';
import { UserRole } from '@prisma/client';

export const Roles = (...roles: UserRole[]) => SetMetadata('roles', roles);
