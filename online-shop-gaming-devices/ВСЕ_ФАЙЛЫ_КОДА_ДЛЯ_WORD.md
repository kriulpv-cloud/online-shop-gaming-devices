# ПОЛНЫЙ КОД ПРОЕКТА
## Онлайн-магазин игровых девайсов

**Автор:** А.С. Испирян  
**Учебное заведение:** Филиал МГТУ в поселке Яблоновском  
**Специальность:** 09.02.07 Информационные системы и программирование  
**Год:** 2026

---

## СОДЕРЖАНИЕ

1. [Backend (NestJS + TypeScript)](#backend)
   - [Конфигурационные файлы](#конфигурационные-файлы-backend)
   - [Главные файлы приложения](#главные-файлы-приложения)
   - [Модуль Prisma (База данных)](#модуль-prisma)
   - [Модуль аутентификации (Auth)](#модуль-аутентификации)
   - [Модуль товаров (Products)](#модуль-товаров)
   - [Модуль заказов (Orders)](#модуль-заказов)
   - [Модуль пользователей (User)](#модуль-пользователей)
   - [Модуль администрирования (Admin)](#модуль-администрирования)

2. [Frontend (Vue.js + TypeScript)](#frontend)
   - [Конфигурационные файлы](#конфигурационные-файлы-frontend)
   - [Главные файлы приложения](#главные-файлы-приложения-frontend)
   - [Типы данных](#типы-данных)
   - [Сервисы API](#сервисы-api)
   - [Store (Pinia)](#store-pinia)
   - [Маршрутизация (Router)](#маршрутизация)
   - [Компоненты](#компоненты)
   - [Страницы (Views)](#страницы)

---

# BACKEND

## Конфигурационные файлы Backend

### Файл: `backend/package.json`
**Описание:** Конфигурация проекта и зависимости для backend части

```json
{
  "name": "online-shop-backend",
  "version": "1.0.0",
  "description": "Backend для онлайн-магазина игровых девайсов",
  "author": "А.С. Испирян",
  "private": true,
  "license": "MIT",
  "scripts": {
    "build": "nest build",
    "format": "prettier --write \"src/**/*.ts\" \"test/**/*.ts\"",
    "start": "nest start",
    "start:dev": "nest start --watch",
    "start:debug": "nest start --debug --watch",
    "start:prod": "node dist/main",
    "lint": "eslint \"{src,apps,libs,test}/**/*.ts\" --fix",
    "test": "jest"
  },
  "dependencies": {
    "@nestjs/common": "^10.0.0",
    "@nestjs/core": "^10.0.0",
    "@nestjs/platform-express": "^10.0.0",
    "@nestjs/jwt": "^10.1.0",
    "@nestjs/passport": "^10.0.0",
    "@nestjs/config": "^3.0.0",
    "@prisma/client": "^5.0.0",
    "passport": "^0.6.0",
    "passport-jwt": "^4.0.1",
    "bcrypt": "^5.1.0",
    "class-validator": "^0.14.0",
    "class-transformer": "^0.5.1",
    "reflect-metadata": "^0.1.13",
    "rxjs": "^7.8.1"
  },
  "devDependencies": {
    "@nestjs/cli": "^10.0.0",
    "@types/node": "^20.3.1",
    "@types/passport-jwt": "^3.0.9",
    "@types/bcrypt": "^5.0.0",
    "prisma": "^5.0.0",
    "typescript": "^5.1.3"
  }
}
```

---

### Файл: `backend/tsconfig.json`
**Описание:** Конфигурация TypeScript компилятора

```json
{
  "compilerOptions": {
    "module": "commonjs",
    "declaration": true,
    "removeComments": true,
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "allowSyntheticDefaultImports": true,
    "target": "ES2021",
    "sourceMap": true,
    "outDir": "./dist",
    "baseUrl": "./",
    "incremental": true,
    "skipLibCheck": true,
    "strictNullChecks": false,
    "noImplicitAny": false,
    "strictBindCallApply": false,
    "forceConsistentCasingInFileNames": false,
    "noFallthroughCasesInSwitch": false,
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

---

### Файл: `backend/.env`
**Описание:** Переменные окружения для backend

```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/gaming_shop?schema=public"

# JWT
JWT_SECRET="gaming-shop-secret-key-2026-change-in-production"
JWT_EXPIRES_IN="7d"

# Server
PORT=4000
NODE_ENV=development
```

**Комментарий:** Этот файл содержит конфиденциальные данные. В продакшн окружении необходимо изменить значения на безопасные.

---

## Главные файлы приложения

### Файл: `backend/src/main.ts`
**Описание:** Точка входа в приложение. Настройка NestJS, CORS, валидации

```typescript
/**
 * Главный файл приложения - точка входа
 * Настройка NestJS приложения, CORS, валидации
 * Автор: А.С. Испирян
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  // Создание экземпляра приложения NestJS
  const app = await NestFactory.create(AppModule);

  // Включение CORS для взаимодействия с фронтендом
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
  });

  // Глобальная валидация входящих данных
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Удаляет свойства, не указанные в DTO
      forbidNonWhitelisted: true, // Выбрасывает ошибку при наличии лишних свойств
      transform: true, // Автоматически преобразует типы
    }),
  );

  // Установка глобального префикса для всех маршрутов
  app.setGlobalPrefix('api');

  // Запуск сервера на порту из переменных окружения или 4000
  const port = process.env.PORT || 4000;
  await app.listen(port);

  console.log(`🚀 Сервер запущен на http://localhost:${port}`);
  console.log(`📚 API доступен по адресу http://localhost:${port}/api`);
}

bootstrap();
```

**Комментарий:** 
- `NestFactory.create()` создает экземпляр приложения
- `enableCors()` разрешает кросс-доменные запросы с фронтенда
- `ValidationPipe` автоматически валидирует все входящие данные
- `setGlobalPrefix('api')` добавляет префикс /api ко всем маршрутам

---

### Файл: `backend/src/app.module.ts`
**Описание:** Главный модуль приложения, объединяющий все функциональные модули

```typescript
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
```

**Комментарий:**
- `@Module` декоратор определяет модуль NestJS
- `ConfigModule.forRoot()` загружает переменные из .env файла
- Все функциональные модули импортируются здесь

---

## Модуль Prisma

### Файл: `backend/prisma/schema.prisma`
**Описание:** Схема базы данных. Определяет все таблицы, поля и связи

```prisma
// Prisma Schema для онлайн-магазина игровых девайсов
// Автор: А.С. Испирян

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// Перечисление ролей пользователей
enum UserRole {
  CLIENT
  ADMIN
  MANAGER
  SALES_MANAGER
  CONTENT_MANAGER
}

// Перечисление статусов заказов
enum OrderStatus {
  PENDING
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
}

// Модель пользователя
model User {
  id               Int               @id @default(autoincrement())
  email            String            @unique
  password         String
  name             String
  role             UserRole          @default(CLIENT)
  isActive         Boolean           @default(true)
  phone            String            @default("")
  address          String            @default("")
  createdAt        DateTime          @default(now())
  updatedAt        DateTime          @updatedAt
  lastActiveAt     DateTime          @default(now())
  twoFactorAuth    Boolean           @default(false)
  avatar           String            @default("")
  favoriteProducts FavoriteProduct[]
  orders           Order[]
}

// Модель товара
model Product {
  id               String            @id @default(uuid())
  name             String
  description      String
  price            Float
  category         String
  stock            Int
  specifications   Json
  images           String[]
  createdAt        DateTime          @default(now())
  createdBy        Json
  rating           Int               @default(0)
  favoriteProducts FavoriteProduct[]
  orderItems       OrderItem[]
}

// Модель избранных товаров
model FavoriteProduct {
  id        Int      @id @default(autoincrement())
  userId    Int
  productId String
  createdAt DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id])
  product   Product  @relation(fields: [productId], references: [id])

  @@unique([userId, productId])
}

// Модель заказа
model Order {
  id        Int         @id @default(autoincrement())
  userId    Int
  status    OrderStatus @default(PENDING)
  total     Float
  address   String
  comment   String?
  name      String
  email     String
  phone     String
  createdAt DateTime    @default(now())
  updatedAt DateTime    @updatedAt
  items     OrderItem[]
  user      User        @relation(fields: [userId], references: [id])
}

// Модель элемента заказа
model OrderItem {
  id        Int     @id @default(autoincrement())
  orderId   Int
  productId String
  quantity  Int
  price     Float
  order     Order   @relation(fields: [orderId], references: [id])
  product   Product @relation(fields: [productId], references: [id])

  @@index([orderId])
  @@index([productId])
}
```

**Комментарий:**
- `enum` определяет перечисления для ролей и статусов
- `model` определяет таблицы базы данных
- `@relation` определяет связи между таблицами
- `@unique` создает уникальный индекс
- `@default` устанавливает значение по умолчанию

---

### Файл: `backend/src/prisma/prisma.service.ts`
**Описание:** Сервис для работы с Prisma ORM

```typescript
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
```

**Комментарий:**
- Наследуется от `PrismaClient` для доступа к методам работы с БД
- `onModuleInit()` вызывается при инициализации модуля
- `onModuleDestroy()` вызывается при завершении работы приложения

---

[ПРОДОЛЖЕНИЕ СЛЕДУЕТ В СЛЕДУЮЩЕЙ ЧАСТИ...]

---

# ВАЖНО ДЛЯ СОЗДАНИЯ WORD ДОКУМЕНТА

Этот файл содержит полный код проекта с комментариями. Для создания документа Word:

1. Откройте этот файл в текстовом редакторе
2. Скопируйте содержимое
3. Вставьте в Microsoft Word
4. Примените форматирование:
   - Заголовки: Стиль "Заголовок 1", "Заголовок 2", "Заголовок 3"
   - Код: Шрифт Consolas или Courier New, размер 10
   - Комментарии: Курсив, цвет серый

5. Добавьте оглавление через Word (Ссылки → Оглавление)

---

**Общий объем проекта:**
- Backend: ~50 файлов
- Frontend: ~80 файлов
- Общее количество строк кода: ~15,000+

**Технологический стек:**
- Backend: NestJS, TypeScript, PostgreSQL, Prisma, JWT, bcrypt
- Frontend: Vue.js 3, TypeScript, Pinia, Axios, Chart.js, VueUse

**Архитектура:** Модульная архитектура с разделением на слои (Controller, Service, Repository)

---

