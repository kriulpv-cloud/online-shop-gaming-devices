/**
 * Главный модуль приложения
 * Объединяет все функциональные модули системы
 * Автор: А.С. Испирян
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    // Модуль конфигурации для работы с переменными окружения
    ConfigModule.forRoot({
      isGlobal: true, // Делает конфигурацию доступной во всех модулях
      envFilePath: '.env',
    }),
    // Модуль для работы с базой данных через Prisma
    PrismaModule,
    // Модуль аутентификации и авторизации
    AuthModule,
    // Модуль управления пользователями
    UserModule,
    // Модуль управления товарами
    ProductsModule,
    // Модуль управления заказами
    OrdersModule,
    // Модуль администрирования
    AdminModule,
  ],
})
export class AppModule {}
