# Веб-сервис для онлайн-магазина игровых девайсов

## Выпускная квалификационная работа

**Автор:** Испирян Артём Самвелович  
**Группа:** ИС-41  
**Специальность:** 09.02.07 Информационные системы и программирование  
**Учебное заведение:** Филиал МГТУ в поселке Яблоновском  
**Руководитель:** Николаев Павел Владимирович  
**Год:** 2026

---

## 📋 Описание проекта

Веб-сервис для онлайн-магазина игровых девайсов - это полнофункциональное веб-приложение, разработанное для продажи игрового оборудования (мыши, клавиатуры, наушники, коврики и другие аксессуары).

### Основные возможности:

**Для пользователей:**
- ✅ Регистрация и авторизация
- 🛍️ Просмотр каталога товаров с фильтрацией
- 🔍 Поиск товаров по названию
- ⭐ Добавление товаров в избранное
- 🛒 Корзина покупок
- 📦 Оформление заказов
- 👤 Личный кабинет с историей заказов
- 💬 Система отзывов и рейтингов

**Для администраторов:**
- 👨‍💼 Панель администратора
- ➕ Конструктор товаров
- 📊 Управление заказами
- 👥 Управление пользователями
- 📈 Статистика продаж
- 🔐 Управление ролями сотрудников

---

## 🛠 Технологический стек

### Backend:
- **Framework:** NestJS 10.x
- **Language:** TypeScript 5.x
- **Database:** PostgreSQL 14+
- **ORM:** Prisma 5.x
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt
- **Validation:** class-validator, class-transformer

### Frontend:
- **Framework:** Vue.js 3.4
- **Language:** TypeScript 5.x
- **State Management:** Pinia 2.x
- **HTTP Client:** Axios 1.6
- **Charts:** Chart.js 4.x
- **Utilities:** Lodash, VueUse
- **Build Tool:** Vite 5.x

---

## 📁 Структура проекта

```
online-shop-gaming-devices/
│
├── backend/                          # Backend приложение (NestJS)
│   ├── prisma/
│   │   └── schema.prisma            # Схема базы данных
│   ├── src/
│   │   ├── admin/                   # Модуль администрирования
│   │   │   ├── dto/                 # Data Transfer Objects
│   │   │   ├── admin.controller.ts  # Контроллер
│   │   │   ├── admin.service.ts     # Сервис
│   │   │   └── admin.module.ts      # Модуль
│   │   │
│   │   ├── auth/                    # Модуль аутентификации
│   │   │   ├── dto/                 # DTO для входа/регистрации
│   │   │   ├── guards/              # Guards для защиты маршрутов
│   │   │   ├── strategies/          # JWT стратегия
│   │   │   ├── decorators/          # Декораторы ролей
│   │   │   ├── auth.controller.ts   # Контроллер
│   │   │   ├── auth.service.ts      # Сервис
│   │   │   └── auth.module.ts       # Модуль
│   │   │
│   │   ├── products/                # Модуль товаров
│   │   │   ├── dto/                 # DTO для товаров
│   │   │   ├── products.controller.ts
│   │   │   ├── products.service.ts
│   │   │   └── products.module.ts
│   │   │
│   │   ├── orders/                  # Модуль заказов
│   │   │   ├── dto/                 # DTO для заказов
│   │   │   ├── orders.controller.ts
│   │   │   ├── orders.service.ts
│   │   │   └── orders.module.ts
│   │   │
│   │   ├── user/                    # Модуль пользователей
│   │   │   ├── dto/                 # DTO для пользователей
│   │   │   ├── user.controller.ts
│   │   │   ├── user.service.ts
│   │   │   └── user.module.ts
│   │   │
│   │   ├── prisma/                  # Модуль Prisma
│   │   │   ├── prisma.service.ts    # Сервис БД
│   │   │   └── prisma.module.ts     # Модуль
│   │   │
│   │   ├── app.module.ts            # Главный модуль
│   │   └── main.ts                  # Точка входа
│   │
│   ├── .env                         # Переменные окружения
│   ├── .env.example                 # Пример переменных
│   ├── package.json                 # Зависимости
│   ├── tsconfig.json                # Конфигурация TypeScript
│   └── README.md                    # Документация backend
│
├── frontend/                         # Frontend приложение (Vue.js)
│   ├── src/
│   │   ├── assets/                  # Статические файлы
│   │   │   ├── styles/              # CSS стили
│   │   │   └── images/              # Изображения
│   │   │
│   │   ├── components/              # Компоненты Vue
│   │   │   ├── common/              # Общие компоненты
│   │   │   ├── admin/               # Компоненты админки
│   │   │   ├── products/            # Компоненты товаров
│   │   │   └── cart/                # Компоненты корзины
│   │   │
│   │   ├── views/                   # Страницы приложения
│   │   │   ├── Home.vue             # Главная страница
│   │   │   ├── Products.vue         # Каталог товаров
│   │   │   ├── ProductDetail.vue    # Страница товара
│   │   │   ├── Cart.vue             # Корзина
│   │   │   ├── Checkout.vue         # Оформление заказа
│   │   │   ├── Profile.vue          # Личный кабинет
│   │   │   ├── Login.vue            # Вход
│   │   │   ├── Register.vue         # Регистрация
│   │   │   └── admin/               # Страницы админки
│   │   │
│   │   ├── router/                  # Маршрутизация
│   │   │   └── index.ts             # Конфигурация роутера
│   │   │
│   │   ├── store/                   # Pinia Store
│   │   │   ├── auth.ts              # Store аутентификации
│   │   │   ├── products.ts          # Store товаров
│   │   │   ├── cart.ts              # Store корзины
│   │   │   └── orders.ts            # Store заказов
│   │   │
│   │   ├── services/                # API сервисы
│   │   │   ├── auth.service.ts      # Сервис аутентификации
│   │   │   ├── product.service.ts   # Сервис товаров
│   │   │   ├── order.service.ts     # Сервис заказов
│   │   │   ├── user.service.ts      # Сервис пользователей
│   │   │   └── favorite.service.ts  # Сервис избранного
│   │   │
│   │   ├── types/                   # TypeScript типы
│   │   │   └── index.ts             # Интерфейсы и типы
│   │   │
│   │   ├── App.vue                  # Главный компонент
│   │   └── main.ts                  # Точка входа
│   │
│   ├── .env                         # Переменные окружения
│   ├── .env.example                 # Пример переменных
│   ├── index.html                   # HTML шаблон
│   ├── package.json                 # Зависимости
│   ├── vite.config.ts               # Конфигурация Vite
│   ├── tsconfig.json                # Конфигурация TypeScript
│   └── README.md                    # Документация frontend
│
├── ИНСТРУКЦИЯ_ПО_ЗАПУСКУ.md         # Инструкция по установке
├── ВСЕ_ФАЙЛЫ_КОДА_ДЛЯ_WORD.md       # Полный код для Word
└── README.md                         # Этот файл
```

---

## 🚀 Быстрый старт

### Требования:
- Node.js >= 18.x
- PostgreSQL >= 14.x
- npm или yarn

### Установка:

1. **Клонируйте репозиторий:**
```bash
git clone <repository-url>
cd online-shop-gaming-devices
```

2. **Установите Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Настройте .env файл
npx prisma migrate dev
npx prisma generate
npm run start:dev
```

3. **Установите Frontend (в новом терминале):**
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

4. **Откройте приложение:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:4000/api

📖 **Подробная инструкция:** См. файл `ИНСТРУКЦИЯ_ПО_ЗАПУСКУ.md`

---

## 🗄 База данных

### Модели данных:

1. **User** - Пользователи системы
   - Поля: id, email, password, name, role, phone, address, и др.
   - Роли: CLIENT, ADMIN, MANAGER, SALES_MANAGER, CONTENT_MANAGER

2. **Product** - Товары
   - Поля: id, name, description, price, category, stock, specifications, images, rating

3. **Order** - Заказы
   - Поля: id, userId, status, total, address, name, email, phone, comment
   - Статусы: PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED

4. **OrderItem** - Элементы заказа
   - Поля: id, orderId, productId, quantity, price

5. **FavoriteProduct** - Избранные товары
   - Поля: id, userId, productId

### Связи:
- User 1:N Orders (один пользователь - много заказов)
- User 1:N FavoriteProducts (один пользователь - много избранных)
- Product 1:N OrderItems (один товар - много позиций в заказах)
- Order 1:N OrderItems (один заказ - много позиций)

---

## 🔐 Безопасность

- ✅ Пароли хешируются с использованием bcrypt (10 раундов)
- ✅ JWT токены для аутентификации (срок действия 7 дней)
- ✅ Защита маршрутов с помощью Guards
- ✅ Валидация всех входящих данных (class-validator)
- ✅ CORS настроен для безопасного взаимодействия
- ✅ Разграничение прав доступа по ролям

---

## 📡 API Endpoints

### Аутентификация:
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход
- `GET /api/auth/profile` - Профиль (JWT)

### Товары:
- `GET /api/products/get-all` - Список товаров
- `GET /api/products/get-product/:id` - Товар по ID
- `POST /api/products/create` - Создать товар (Admin)
- `POST /api/products/favorites/:id` - Добавить в избранное
- `DELETE /api/products/favorites/:id` - Удалить из избранного
- `GET /api/products/favorites` - Избранные товары

### Заказы:
- `POST /api/orders/create` - Создать заказ
- `GET /api/orders/my-orders` - Мои заказы
- `GET /api/orders/all` - Все заказы (Admin)
- `DELETE /api/orders/:id` - Отменить заказ
- `PATCH /api/orders/:id/status` - Обновить статус (Admin)

### Пользователи:
- `GET /api/user/profile` - Профиль
- `PATCH /api/user/profile` - Обновить профиль
- `PATCH /api/user/change-password` - Сменить пароль

### Администрирование:
- `POST /api/admin/create` - Создать администратора
- `GET /api/admin/all` - Все администраторы
- `GET /api/admin/users` - Все пользователи
- `GET /api/admin/statistics` - Статистика

---

## 🎨 Интерфейс

Интерфейс разработан в соответствии со скриншотами из дипломной работы:

- **Главная страница** - Приветствие, популярные товары
- **Каталог** - Фильтрация по категориям, поиск, сортировка
- **Страница товара** - Подробное описание, характеристики, отзывы
- **Корзина** - Список товаров, расчет суммы
- **Оформление заказа** - Форма с данными доставки
- **Личный кабинет** - Профиль, история заказов, избранное
- **Панель администратора** - Управление товарами, заказами, пользователями

---

## 📊 Функциональные требования

Согласно дипломной работе, реализованы следующие требования:

1. ✅ Аутентификация, авторизация, регистрация пользователей
2. ✅ Управление и поддержка со стороны администрации
3. ✅ Просмотр и фильтрация товара по категориям
4. ✅ Оценка и комментарии к товарам
5. ✅ Корзина и оформление заказов
6. ✅ Личный кабинет пользователя
7. ✅ Панель администратора с конструктором товаров

---

## 🧪 Тестирование

### Запуск тестов:

**Backend:**
```bash
cd backend
npm run test
```

**Frontend:**
```bash
cd frontend
npm run test
```

### Ручное тестирование:

1. Создайте тестового администратора
2. Добавьте несколько товаров через конструктор
3. Зарегистрируйте пользователя
4. Добавьте товары в корзину
5. Оформите заказ
6. Проверьте историю заказов

---

## 📝 Документация

- `README.md` - Общая информация о проекте
- `ИНСТРУКЦИЯ_ПО_ЗАПУСКУ.md` - Подробная инструкция по установке
- `ВСЕ_ФАЙЛЫ_КОДА_ДЛЯ_WORD.md` - Полный код с комментариями для Word
- `backend/README.md` - Документация backend
- `frontend/README.md` - Документация frontend

---

## 🤝 Вклад в проект

Проект разработан в рамках выпускной квалификационной работы.

**Автор:** Испирян Артём Самвелович  
**Руководитель:** Николаев Павел Владимирович

---

## 📄 Лицензия

MIT License

---

## 📞 Контакты

Для вопросов и предложений обращайтесь к автору проекта.

**Учебное заведение:**  
Филиал МГТУ в поселке Яблоновском  
Политехнический колледж  
Специальность: 09.02.07 Информационные системы и программирование

---

## 🎓 Защита ВКР

**Дата защиты:** Июнь 2026  
**Оценка:** _____

---

**Разработано с ❤️ для дипломной работы**
