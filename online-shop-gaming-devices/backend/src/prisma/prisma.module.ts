/**
 * Модуль Prisma
 * Экспортирует PrismaService для использования в других модулях
 * Автор: А.С. Испирян
 */

import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Делает модуль глобальным - доступным во всех модулях без явного импорта
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Экспортируем сервис для использования в других модулях
})
export class PrismaModule {}
