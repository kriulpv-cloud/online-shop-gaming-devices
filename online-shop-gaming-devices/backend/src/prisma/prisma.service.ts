/**
 * Сервис для работы с Prisma ORM
 * Управляет подключением к базе данных
 * Автор: А.С. Испирян
 */

import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  /**
   * Подключение к базе данных при инициализации модуля
   */
  async onModuleInit() {
    await this.$connect();
    console.log('✅ База данных PostgreSQL подключена');
  }

  /**
   * Отключение от базы данных при завершении работы модуля
   */
  async onModuleDestroy() {
    await this.$disconnect();
    console.log('❌ База данных PostgreSQL отключена');
  }
}
