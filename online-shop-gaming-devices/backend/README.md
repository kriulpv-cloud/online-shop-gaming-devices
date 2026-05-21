# Backend - Онлайн-магазин игровых девайсов

## Описание
Backend часть веб-сервиса для онлайн-магазина игровых девайсов, разработанная на NestJS с использованием PostgreSQL и Prisma ORM.

**Автор:** А.С. Испирян  
**Учебное заведение:** Филиал МГТУ в поселке Яблоновском  
**Год:** 2026

## Технологический стек
- **Framework:** NestJS 10.x
- **Language:** TypeScript 5.x
- **Database:** PostgreSQL
- **ORM:** Prisma 5.x
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt
- **Validation:** class-validator, class-transformer

## Архитектура
Приложение построено на модульной архитектуре NestJS:

### Модули:
1. **AuthModule** - Аутентификация и авторизация
2. **UserModule** - Управление пользователями
3. **ProductsModule** - Управление товарами
4. **OrdersModule** - Управление заказами
5. **AdminModule** - Администрирование системы
6. **PrismaModule** - Работа с базой данных

## Установка и запуск

### Предварительные требования
- Node.js >= 18.x
- PostgreSQL >= 14.x
- npm или yarn

### Шаги установки

1. Установите зависимости:
```bash
npm install
```

2. Настройте переменные окружения:
Скопируйте `.env.example` в `.env` и настройте параметры:
```bash
cp .env.example .env
```

3. Настройте подключение к PostgreSQL в файле `.env`:
```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

4. Примените миграции базы данных:
```bash
npx prisma migrate dev --name init
```

5. Сгенерируйте Prisma Client:
```bash
npx prisma generate
```

6. Запустите сервер в режиме разработки:
```bash
npm run start:dev
```

Сервер будет доступен по адресу: `http://localhost:4000`

## API Endpoints

### Аутентификация
- `POST /api/auth/register` - Регистрация пользователя
- `POST /api/auth/login` - Вход в систему
- `GET /api/auth/profile` - Получение профиля (требует JWT)

### Товары
- `GET /api/products/get-all` - Получение всех товаров с фильтрацией
- `GET /api/products/get-product/:id` - Получение товара по ID
- `POST /api/products/create` - Создание товара (только админ)
- `POST /api/products/favorites/:productId` - Добавить в избранное
- `DELETE /api/products/favorites/:productId` - Удалить из избранного
- `GET /api/products/favorites` - Получить избранные товары

### Заказы
- `POST /api/orders/create` - Создание заказа
- `GET /api/orders/my-orders` - Получение заказов пользователя
- `GET /api/orders/all` - Получение всех заказов (только админ)
- `GET /api/orders/:id` - Получение заказа по ID
- `DELETE /api/orders/:id` - Отмена заказа
- `PATCH /api/orders/:id/status` - Обновление статуса (только админ)

### Пользователи
- `GET /api/user/profile` - Получение профиля
- `PATCH /api/user/profile` - Обновление профиля
- `PATCH /api/user/change-password` - Изменение пароля
- `GET /api/user/orders` - Получение заказов

### Администрирование
- `POST /api/admin/create` - Создание администратора
- `GET /api/admin/all` - Получение всех администраторов
- `GET /api/admin/users` - Получение всех пользователей
- `GET /api/admin/statistics` - Получение статистики

## База данных

### Модели:
- **User** - Пользователи системы
- **Product** - Товары
- **Order** - Заказы
- **OrderItem** - Элементы заказа
- **FavoriteProduct** - Избранные товары

### Роли пользователей:
- `CLIENT` - Обычный пользователь
- `ADMIN` - Администратор
- `MANAGER` - Менеджер
- `SALES_MANAGER` - Менеджер по продажам
- `CONTENT_MANAGER` - Контент-менеджер

### Статусы заказов:
- `PENDING` - Ожидает обработки
- `PROCESSING` - В обработке
- `SHIPPED` - Отправлен
- `DELIVERED` - Доставлен
- `CANCELLED` - Отменен

## Команды разработки

```bash
# Разработка
npm run start:dev

# Сборка
npm run build

# Продакшн
npm run start:prod

# Тестирование
npm run test

# Prisma Studio (GUI для БД)
npx prisma studio

# Создание миграции
npx prisma migrate dev --name migration_name

# Применение миграций
npx prisma migrate deploy
```

## Безопасность
- Пароли хешируются с использованием bcrypt
- JWT токены для аутентификации
- Защита маршрутов с помощью Guards
- Валидация входных данных с помощью class-validator
- CORS настроен для фронтенда

## Структура проекта
```
backend/
├── prisma/
│   └── schema.prisma          # Схема базы данных
├── src/
│   ├── admin/                 # Модуль администрирования
│   ├── auth/                  # Модуль аутентификации
│   ├── orders/                # Модуль заказов
│   ├── prisma/                # Модуль Prisma
│   ├── products/              # Модуль товаров
│   ├── user/                  # Модуль пользователей
│   ├── app.module.ts          # Главный модуль
│   └── main.ts                # Точка входа
├── .env                       # Переменные окружения
├── package.json               # Зависимости
└── tsconfig.json              # Конфигурация TypeScript
```

## Лицензия
MIT

## Контакты
Для вопросов и предложений обращайтесь к автору проекта.
