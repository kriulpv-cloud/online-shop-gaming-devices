# 📖 Подробная инструкция по установке и запуску проекта

## Системные требования

### Минимальные требования:
- **Операционная система:** Windows 10/11, macOS 10.15+, Linux (Ubuntu 20.04+)
- **Процессор:** Intel Core i3 или аналог
- **Оперативная память:** 4 ГБ
- **Свободное место на диске:** 2 ГБ

### Необходимое ПО:
- **Node.js:** версия 18.x или выше ([скачать](https://nodejs.org/))
- **PostgreSQL:** версия 14.x или выше ([скачать](https://www.postgresql.org/download/))
- **Git:** для клонирования репозитория ([скачать](https://git-scm.com/))
- **Текстовый редактор:** VS Code, WebStorm или любой другой

## Шаг 1: Установка Node.js

### Windows:
1. Скачайте установщик с официального сайта: https://nodejs.org/
2. Запустите установщик и следуйте инструкциям
3. Проверьте установку:
```bash
node --version
npm --version
```

### macOS:
```bash
# Используя Homebrew
brew install node

# Проверка
node --version
npm --version
```

### Linux (Ubuntu/Debian):
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Проверка
node --version
npm --version
```

## Шаг 2: Установка PostgreSQL

### Windows:
1. Скачайте установщик: https://www.postgresql.org/download/windows/
2. Запустите установщик
3. Запомните пароль для пользователя `postgres`
4. Порт по умолчанию: 5432

### macOS:
```bash
# Используя Homebrew
brew install postgresql@14
brew services start postgresql@14
```

### Linux (Ubuntu/Debian):
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### Создание базы данных:
```bash
# Войдите в PostgreSQL
psql -U postgres

# Создайте базу данных
CREATE DATABASE gaming_store;

# Выйдите
\q
```

## Шаг 3: Клонирование проекта

```bash
# Клонируйте репозиторий (замените на ваш URL)
git clone <repository-url>

# Перейдите в папку проекта
cd gaming-store
```

## Шаг 4: Настройка Backend

### 4.1. Установка зависимостей
```bash
cd gaming-store-backend
npm install
```

### 4.2. Настройка переменных окружения
Создайте файл `.env` в папке `gaming-store-backend`:

```env
# Подключение к базе данных
# Формат: postgresql://пользователь:пароль@хост:порт/имя_базы
DATABASE_URL="postgresql://postgres:ваш_пароль@localhost:5432/gaming_store?schema=public"

# Секретный ключ для JWT (замените на свой уникальный ключ)
JWT_SECRET="ваш-секретный-ключ-минимум-32-символа"

# Время жизни токена
JWT_EXPIRES_IN="7d"

# Порт сервера
PORT=4000
```

**⚠️ Важно:** Замените `ваш_пароль` на пароль от PostgreSQL!

### 4.3. Применение миграций базы данных
```bash
# Создание и применение миграций
npx prisma migrate dev --name init

# Генерация Prisma Client
npx prisma generate
```

### 4.4. (Опционально) Заполнение тестовыми данными
Создайте файл `prisma/seed.ts` для начальных данных:

```typescript
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Создание администратора
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  await prisma.user.create({
    data: {
      email: 'admin@gaming-store.com',
      password: hashedPassword,
      name: 'Администратор',
      role: 'ADMIN',
    },
  });

  console.log('✅ Тестовые данные добавлены');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

Запустите:
```bash
npx ts-node prisma/seed.ts
```

### 4.5. Запуск Backend
```bash
# Режим разработки (с автоперезагрузкой)
npm run start:dev

# Вы должны увидеть:
# 🚀 Сервер запущен на порту 4000
# ✅ База данных подключена
```

Backend будет доступен по адресу: **http://localhost:4000**

## Шаг 5: Настройка Frontend

### 5.1. Установка зависимостей
Откройте новый терминал:

```bash
cd gaming-store-frontend
npm install
```

### 5.2. Настройка переменных окружения
Создайте файл `.env` в папке `gaming-store-frontend`:

```env
# URL Backend API
VITE_BASE_HOST=http://localhost:4000

# Cloudinary (для загрузки изображений)
# Зарегистрируйтесь на https://cloudinary.com/ для получения данных
VITE_CLOUDINARY_CLOUD_NAME=ваше_имя_облака
VITE_CLOUDINARY_UPLOAD_PRESET=ваш_preset
```

**Примечание:** Cloudinary используется для загрузки изображений товаров. Если не хотите настраивать, можно использовать прямые URL изображений.

### 5.3. Запуск Frontend
```bash
# Режим разработки
npm run dev

# Вы должны увидеть:
# VITE v4.x.x  ready in xxx ms
# ➜  Local:   http://localhost:5173/
```

Frontend будет доступен по адресу: **http://localhost:5173**

## Шаг 6: Проверка работоспособности

### 6.1. Откройте браузер
Перейдите по адресу: http://localhost:5173

### 6.2. Регистрация пользователя
1. Нажмите "Зарегистрироваться"
2. Заполните форму:
   - Имя: Ваше имя
   - Email: test@example.com
   - Пароль: test123
3. Нажмите "Зарегистрироваться"

### 6.3. Вход в систему
1. Используйте созданные учетные данные
2. После входа вы попадете на главную страницу

### 6.4. Вход как администратор
Если вы создали тестового администратора:
- Email: admin@gaming-store.com
- Пароль: admin123

## Возможные проблемы и решения

### Проблема 1: Ошибка подключения к базе данных
**Ошибка:** `Can't reach database server`

**Решение:**
1. Проверьте, запущен ли PostgreSQL:
```bash
# Windows
services.msc (найдите postgresql)

# macOS/Linux
sudo systemctl status postgresql
```

2. Проверьте правильность DATABASE_URL в `.env`
3. Проверьте пароль и имя базы данных

### Проблема 2: Порт уже занят
**Ошибка:** `Port 4000 is already in use`

**Решение:**
1. Измените порт в `.env` файле backend:
```env
PORT=4001
```

2. Обновите VITE_BASE_HOST в frontend `.env`:
```env
VITE_BASE_HOST=http://localhost:4001
```

### Проблема 3: Ошибки при установке зависимостей
**Ошибка:** `npm ERR! code EACCES`

**Решение:**
```bash
# Очистите кэш npm
npm cache clean --force

# Удалите node_modules и package-lock.json
rm -rf node_modules package-lock.json

# Установите заново
npm install
```

### Проблема 4: Prisma не генерирует клиент
**Решение:**
```bash
# Удалите node_modules
rm -rf node_modules

# Переустановите зависимости
npm install

# Сгенерируйте Prisma Client
npx prisma generate
```

## Дополнительные команды

### Backend:
```bash
# Просмотр базы данных через Prisma Studio
npx prisma studio

# Создание новой миграции
npx prisma migrate dev --name название_миграции

# Сброс базы данных
npx prisma migrate reset

# Форматирование кода
npm run format

# Линтинг
npm run lint
```

### Frontend:
```bash
# Сборка для production
npm run build

# Предпросмотр production сборки
npm run preview

# Проверка типов TypeScript
npm run type-check
```

## Рекомендации по разработке

### VS Code расширения:
- **Volar** - поддержка Vue 3
- **Prisma** - подсветка синтаксиса Prisma
- **ESLint** - линтинг кода
- **Prettier** - форматирование кода

### Полезные ссылки:
- [Документация NestJS](https://docs.nestjs.com/)
- [Документация Vue.js](https://vuejs.org/)
- [Документация Prisma](https://www.prisma.io/docs/)
- [Документация PostgreSQL](https://www.postgresql.org/docs/)

## Поддержка

При возникновении проблем:
1. Проверьте логи в консоли
2. Убедитесь, что все сервисы запущены
3. Проверьте правильность конфигурации `.env` файлов
4. Обратитесь к документации используемых технологий

---

**Успешной разработки! 🚀**
