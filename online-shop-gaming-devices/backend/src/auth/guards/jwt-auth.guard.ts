/**
 * Guard для защиты маршрутов с помощью JWT
 * Проверяет наличие и валидность JWT токена
 * Автор: А.С. Испирян
 */

import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
