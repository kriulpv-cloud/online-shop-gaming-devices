# ИНСТРУКЦИЯ ПО СОЗДАНИЮ ДОКУМЕНТА WORD

## Для дипломной работы: Онлайн-магазин игровых девайсов

**Автор:** Испирян А.С.  
**Дата:** Май 2026

---

## ЧТО НУЖНО СДЕЛАТЬ

Необходимо создать документ Microsoft Word (.docx) с полным кодом проекта, включая:
- Все файлы Backend
- Все файлы Frontend
- Комментарии к коду на русском языке
- Описание назначения каждого файла

---

## СТРУКТУРА ДОКУМЕНТА WORD

### 1. Титульная страница
```
ПРИЛОЖЕНИЕ

ПОЛНЫЙ КОД ПРОЕКТА

Онлайн-магазин игровых девайсов

Выпускная квалификационная работа
Испирян Артём Самвелович
Группа ИС-41

Филиал МГТУ в поселке Яблоновском
2026
```

### 2. Содержание
```
СОДЕРЖАНИЕ

1. Backend (NestJS) ................................................ 3
   1.1. Конфигурационные файлы ................................. 3
   1.2. Схема базы данных (Prisma) ............................ 5
   1.3. Главные файлы приложения ............................... 8
   1.4. Модуль Prisma .......................................... 10
   1.5. Модуль аутентификации (Auth) .......................... 12
   1.6. Модуль товаров (Products) ............................. 20
   1.7. Модуль заказов (Order) ................................ 28
   1.8. Модуль пользователей (User) ........................... 35
   1.9. Модуль администрирования (Admin) ...................... 42

2. Frontend (Vue.js) .............................................. 48
   2.1. Конфигурационные файлы ................................. 48
   2.2. Главные файлы приложения ............................... 51
   2.3. TypeScript типы ........................................ 53
   2.4. API Сервисы ............................................ 56
   2.5. Роутер ................................................. 62
   2.6. Страницы приложения .................................... 65
   2.7. Стили .................................................. 95

3. Инструкции по запуску ......................................... 98
```

### 3. Основное содержание

Для каждого файла используйте следующий формат:

```
═══════════════════════════════════════════════════════════════
ФАЙЛ: backend/package.json
НАЗНАЧЕНИЕ: Конфигурация проекта и зависимости
═══════════════════════════════════════════════════════════════

[КОД ФАЙЛА]

───────────────────────────────────────────────────────────────
КОММЕНТАРИИ:
- Описание назначения файла
- Ключевые зависимости
- Важные скрипты
───────────────────────────────────────────────────────────────
```

---

## ФОРМАТИРОВАНИЕ КОДА В WORD

### Настройки шрифта для кода:
- **Шрифт:** Consolas или Courier New
- **Размер:** 9-10 pt
- **Цвет:** Черный
- **Фон:** Светло-серый (#F5F5F5)

### Настройки для заголовков:
- **Заголовок 1 (Разделы):** Arial, 16 pt, Жирный
- **Заголовок 2 (Подразделы):** Arial, 14 pt, Жирный
- **Заголовок 3 (Файлы):** Arial, 12 pt, Жирный

### Настройки для комментариев:
- **Шрифт:** Arial
- **Размер:** 10 pt
- **Цвет:** Темно-синий (#000080)
- **Стиль:** Курсив

---

## ПОРЯДОК ДОБАВЛЕНИЯ ФАЙЛОВ

### BACKEND

#### 1. Конфигурационные файлы (стр. 3-7)
1. `backend/package.json`
2. `backend/tsconfig.json`
3. `backend/nest-cli.json`
4. `backend/.env.example`

#### 2. Схема базы данных (стр. 8-12)
1. `backend/prisma/schema.prisma`

#### 3. Главные файлы (стр. 13-17)
1. `backend/src/main.ts`
2. `backend/src/app.module.ts`

#### 4. Модуль Prisma (стр. 18-20)
1. `backend/src/prisma/prisma.module.ts`
2. `backend/src/prisma/prisma.service.ts`

#### 5. Модуль Auth (стр. 21-30)
1. `backend/src/auth/auth.module.ts`
2. `backend/src/auth/auth.controller.ts`
3. `backend/src/auth/auth.service.ts`
4. `backend/src/auth/dto/login.dto.ts`
5. `backend/src/auth/dto/register.dto.ts`
6. `backend/src/auth/strategies/jwt.strategy.ts`
7. `backend/src/auth/guards/jwt-auth.guard.ts`

#### 6. Модуль Products (стр. 31-42)
1. `backend/src/products/products.module.ts`
2. `backend/src/products/products.controller.ts`
3. `backend/src/products/products.service.ts`
4. `backend/src/products/dto/create-product.dto.ts`
5. `backend/src/products/dto/product-filters.dto.ts`

#### 7. Модуль Order (стр. 43-52)
1. `backend/src/order/order.module.ts`
2. `backend/src/order/order.controller.ts`
3. `backend/src/order/order.service.ts`
4. `backend/src/order/dto/create-order.dto.ts`

#### 8. Модуль User (стр. 53-62)
1. `backend/src/user/user.module.ts`
2. `backend/src/user/user.controller.ts`
3. `backend/src/user/user.service.ts`
4. `backend/src/user/dto/update-user.dto.ts`
5. `backend/src/user/dto/change-password.dto.ts`

#### 9. Модуль Admin (стр. 63-70)
1. `backend/src/admin/admin.module.ts`
2. `backend/src/admin/admin.controller.ts`
3. `backend/src/admin/admin.service.ts`
4. `backend/src/admin/dto/create-admin.dto.ts`

### FRONTEND

#### 10. Конфигурационные файлы (стр. 71-78)
1. `frontend/package.json`
2. `frontend/tsconfig.json`
3. `frontend/tsconfig.node.json`
4. `frontend/vite.config.ts`
5. `frontend/index.html`
6. `frontend/.env.example`

#### 11. Главные файлы (стр. 79-82)
1. `frontend/src/main.ts`
2. `frontend/src/App.vue`

#### 12. TypeScript типы (стр. 83-88)
1. `frontend/src/types/productTypes.ts`
2. `frontend/src/types/userTypes.ts`
3. `frontend/src/types/orderTypes.ts`

#### 13. API Сервисы (стр. 89-98)
1. `frontend/src/services/auth/authService.ts`
2. `frontend/src/services/product/productService.ts`

#### 14. Роутер (стр. 99-103)
1. `frontend/src/router/index.ts`

#### 15. Страницы (стр. 104-150)
1. `frontend/src/views/HomePage.vue`
2. `frontend/src/views/AuthPage.vue`
3. `frontend/src/views/RegisterPage.vue` (создать)
4. `frontend/src/views/CatalogPage.vue` (создать)
5. `frontend/src/views/ProductPage.vue` (создать)
6. `frontend/src/views/CartPage.vue` (создать)
7. `frontend/src/views/CheckoutPage.vue` (создать)
8. `frontend/src/views/ProfilePage.vue` (создать)
9. `frontend/src/views/admin/AdminLayout.vue` (создать)
10. `frontend/src/views/admin/DashboardPage.vue` (создать)
11. `frontend/src/views/admin/ProductsPage.vue` (создать)
12. `frontend/src/views/admin/ConstructorPage.vue` (создать)
13. `frontend/src/views/admin/OrdersPage.vue` (создать)
14. `frontend/src/views/admin/StaffPage.vue` (создать)

#### 16. Стили (стр. 151-155)
1. `frontend/src/assets/styles/main.css`

---

## КОММЕНТАРИИ К КОДУ

Для каждого файла добавьте комментарии:

### Для Backend файлов:

```typescript
/**
 * ФАЙЛ: auth.service.ts
 * МОДУЛЬ: Аутентификация
 * НАЗНАЧЕНИЕ: Содержит бизнес-логику для регистрации, входа и валидации пользователей
 * 
 * ОСНОВНЫЕ МЕТОДЫ:
 * - validateUser() - Проверка учетных данных пользователя
 * - login() - Вход в систему с генерацией JWT токена
 * - register() - Регистрация нового пользователя
 * 
 * ИСПОЛЬЗУЕМЫЕ ТЕХНОЛОГИИ:
 * - bcrypt - для хеширования паролей
 * - JWT - для создания токенов авторизации
 * - Prisma - для работы с базой данных
 */
```

### Для Frontend файлов:

```vue
<!--
  ФАЙЛ: HomePage.vue
  КОМПОНЕНТ: Главная страница
  НАЗНАЧЕНИЕ: Отображает главную страницу сайта с hero секцией, преимуществами и категориями
  
  ОСНОВНЫЕ СЕКЦИИ:
  - Header - Навигационное меню
  - Hero - Главный баннер с призывом к действию
  - Features - Преимущества магазина
  - Categories - Категории товаров
  - Footer - Подвал сайта
  
  ИСПОЛЬЗУЕМЫЕ ТЕХНОЛОГИИ:
  - Vue 3 Composition API
  - Vue Router для навигации
  - Computed properties для реактивности
-->
```

---

## ПРИМЕР ОФОРМЛЕНИЯ СТРАНИЦЫ

```
═══════════════════════════════════════════════════════════════
1.5. МОДУЛЬ АУТЕНТИФИКАЦИИ (AUTH)
═══════════════════════════════════════════════════════════════

Модуль Auth отвечает за регистрацию, вход и авторизацию пользователей
в системе. Использует JWT токены для безопасной аутентификации.

───────────────────────────────────────────────────────────────
ФАЙЛ: backend/src/auth/auth.module.ts
НАЗНАЧЕНИЕ: Модуль аутентификации
───────────────────────────────────────────────────────────────

/**
 * Модуль аутентификации
 * Автор: А.С. Испирян
 * Описание: Управляет регистрацией, входом и авторизацией пользователей
 */

import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './strategies/jwt.strategy';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: '7d',
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService, JwtStrategy, PassportModule],
})
export class AuthModule {}

───────────────────────────────────────────────────────────────
КОММЕНТАРИИ:
───────────────────────────────────────────────────────────────

1. ИМПОРТЫ:
   - JwtModule - для работы с JWT токенами
   - PassportModule - для стратегий аутентификации
   - ConfigModule - для доступа к переменным окружения

2. КОНФИГУРАЦИЯ JWT:
   - secret - секретный ключ из .env файла
   - expiresIn - срок действия токена (7 дней)

3. ПРОВАЙДЕРЫ:
   - AuthService - бизнес-логика аутентификации
   - JwtStrategy - стратегия проверки JWT токенов

4. ЭКСПОРТЫ:
   - AuthService - для использования в других модулях
   - JwtStrategy - для защиты маршрутов
   - PassportModule - для Guards

═══════════════════════════════════════════════════════════════
```

---

## НАСТРОЙКИ СТРАНИЦЫ WORD

### Параметры страницы:
- **Ориентация:** Книжная
- **Поля:**
  - Верхнее: 2 см
  - Нижнее: 2 см
  - Левое: 3 см
  - Правое: 1.5 см
- **Размер бумаги:** A4
- **Нумерация:** Внизу страницы, по центру

### Параметры абзаца:
- **Междустрочный интервал:** 1.15
- **Отступ первой строки:** 0 см (для кода)
- **Выравнивание:** По левому краю (для кода)

---

## ФИНАЛЬНАЯ ПРОВЕРКА

Перед сдачей документа проверьте:

✅ Все файлы добавлены  
✅ Код отформатирован правильно  
✅ Комментарии на русском языке  
✅ Нумерация страниц корректна  
✅ Содержание соответствует страницам  
✅ Нет ошибок в коде  
✅ Все разделы присутствуют  
✅ Титульная страница оформлена  
✅ Кодировка текста UTF-8  
✅ Файл сохранен в формате .docx  

---

## РЕКОМЕНДАЦИИ

1. **Используйте таблицы** для лучшей структуризации информации
2. **Добавьте разрывы страниц** между крупными разделами
3. **Используйте колонтитулы** с названием проекта
4. **Добавьте оглавление** с автоматическими ссылками
5. **Проверьте орфографию** перед сдачей
6. **Сохраните резервную копию** документа

---

## ИСТОЧНИКИ КОДА

Весь код находится в папке `online-shop-gaming-devices/`

Для удобства создан файл `КОД_ПРОЕКТА_ПОЛНЫЙ.md` с начальной структурой документа.

---

**Автор:** Испирян Артём Самвелович  
**Дата:** Май 2026  
**Статус:** Готово к оформлению
