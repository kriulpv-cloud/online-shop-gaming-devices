# Инструкция по установке и запуску

## Пошаговая инструкция

### Шаг 1: Установка PostgreSQL

1. Скачайте PostgreSQL с официального сайта: https://www.postgresql.org/download/
2. Установите PostgreSQL (версия 14 или выше)
3. Запомните пароль для пользователя `postgres`
4. Создайте базу данных:

```sql
CREATE DATABASE online_shop_db;
```

### Шаг 2: Установка Node.js

1. Скачайте Node.js с официального сайта: https://nodejs.org/
2. Установите Node.js (версия 18 или выше)
3. Проверьте установку:

```bash
node --version
npm --version
```

### Шаг 3: Настройка Backend

1. Откройте терминал в папке `backend`

```bash
cd backend
```

2. Установите зависимости:

```bash
npm install
```

3. Настройте файл `.env`:

Откройте файл `backend/.env` и измените параметры:

```env
DATABASE_URL="postgresql://postgres:ВАШ_ПАРОЛЬ@localhost:5432/online_shop_db?schema=public"
JWT_SECRET="online-shop-gaming-devices-secret-key-2026"
PORT=4000
```

Замените `ВАШ_ПАРОЛЬ` на пароль от PostgreSQL.

4. Инициализируйте базу данных:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

5. Запустите сервер:

```bash
npm run start:dev
```

Сервер запустится на `http://localhost:4000`

### Шаг 4: Настройка Frontend

1. Откройте новый терминал в папке `frontend`

```bash
cd frontend
```

2. Установите зависимости:

```bash
npm install
```

3. Проверьте файл `.env`:

Файл `frontend/.env` должен содержать:

```env
VITE_BASE_HOST=http://localhost:4000
```

4. Запустите приложение:

```bash
npm run dev
```

Приложение откроется в браузере по адресу `http://localhost:5173`

### Шаг 5: Создание первого администратора

1. Откройте браузер и перейдите на `http://localhost:5173/register`
2. Зарегистрируйте пользователя
3. В базе данных измените роль пользователя на ADMIN:

```sql
UPDATE "User" SET role = 'ADMIN' WHERE email = 'ваш_email@example.com';
```

Или используйте pgAdmin/DBeaver для изменения роли.

## Проверка работоспособности

### 1. Проверка Backend

Откройте в браузере или Postman:

```
GET http://localhost:4000/api/products/get-all
```

Должен вернуться пустой массив `[]` (если товаров еще нет).

### 2. Проверка Frontend

1. Откройте `http://localhost:5173`
2. Должна отобразиться главная страница
3. Перейдите в "Каталог" - должна открыться страница каталога
4. Войдите в систему через "Вход"

### 3. Проверка панели администратора

1. Войдите под учетной записью с ролью ADMIN
2. Перейдите в "Админ" или `http://localhost:5173/admin/dashboard`
3. Должна открыться панель администратора
4. Попробуйте создать товар через "Конструктор"

## Возможные проблемы и решения

### Проблема 1: Ошибка подключения к базе данных

**Ошибка:** `Can't reach database server`

**Решение:**
1. Убедитесь, что PostgreSQL запущен
2. Проверьте правильность параметров в `DATABASE_URL`
3. Проверьте, что база данных `online_shop_db` создана

### Проблема 2: Порт уже занят

**Ошибка:** `Port 4000 is already in use`

**Решение:**
1. Измените порт в `backend/.env`:
```env
PORT=4001
```
2. Измените порт в `frontend/.env`:
```env
VITE_BASE_HOST=http://localhost:4001
```

### Проблема 3: Ошибка CORS

**Ошибка:** `CORS policy: No 'Access-Control-Allow-Origin'`

**Решение:**
Убедитесь, что в `backend/src/main.ts` настроен CORS:
```typescript
app.enableCors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
});
```

### Проблема 4: Модули не найдены

**Ошибка:** `Cannot find module`

**Решение:**
```bash
# Удалите node_modules и переустановите
rm -rf node_modules package-lock.json
npm install
```

## Тестовые данные

### Создание тестового пользователя

**Email:** `admin@test.com`  
**Пароль:** `123456`  
**Роль:** `ADMIN`

### Создание тестового товара

Через панель администратора:
1. Перейдите в "Конструктор"
2. Заполните форму:
   - Название: "Logitech G Pro X"
   - Категория: "Мышь"
   - Цена: 7990
   - Количество: 10
   - Описание: "Профессиональная игровая мышь"
3. Загрузите изображение
4. Нажмите "Создать товар"

## Команды для разработки

### Backend

```bash
# Запуск в режиме разработки
npm run start:dev

# Сборка проекта
npm run build

# Запуск в production
npm run start:prod

# Форматирование кода
npm run format

# Линтинг
npm run lint

# Тестирование
npm run test
```

### Frontend

```bash
# Запуск в режиме разработки
npm run dev

# Сборка для production
npm run build

# Предпросмотр production сборки
npm run preview

# Линтинг
npm run lint
```

### Prisma

```bash
# Генерация Prisma Client
npx prisma generate

# Создание миграции
npx prisma migrate dev --name migration_name

# Применение миграций
npx prisma migrate deploy

# Открыть Prisma Studio (GUI для БД)
npx prisma studio

# Сброс базы данных
npx prisma migrate reset
```

## Полезные ссылки

- **Backend API:** http://localhost:4000
- **Frontend:** http://localhost:5173
- **Prisma Studio:** http://localhost:5555 (после `npx prisma studio`)
- **PostgreSQL:** localhost:5432

## Контакты для поддержки

При возникновении проблем обращайтесь:
- **Автор:** Испирян А.С.
- **Руководитель:** Николаев П.В.

---

*Последнее обновление: Май 2026*
