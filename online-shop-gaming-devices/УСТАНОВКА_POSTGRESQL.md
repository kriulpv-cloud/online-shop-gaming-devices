# ИНСТРУКЦИЯ ПО УСТАНОВКЕ POSTGRESQL

**Для проекта:** Онлайн-магазин игровых девайсов  
**Автор:** А.С. Испирян  
**Дата:** 03.05.2026

---

## 📋 СОДЕРЖАНИЕ

1. [Зачем нужен PostgreSQL](#зачем-нужен-postgresql)
2. [Скачивание PostgreSQL](#скачивание-postgresql)
3. [Установка PostgreSQL](#установка-postgresql)
4. [Настройка базы данных](#настройка-базы-данных)
5. [Подключение к проекту](#подключение-к-проекту)
6. [Проверка работы](#проверка-работы)
7. [Альтернативные варианты](#альтернативные-варианты)

---

## 🎯 ЗАЧЕМ НУЖЕН POSTGRESQL

PostgreSQL - это система управления базами данных (СУБД), которая используется в нашем проекте для хранения:
- Пользователей и их данных
- Товаров и их характеристик
- Заказов и истории покупок
- Избранных товаров

**Без PostgreSQL проект не запустится!**

---

## 📥 СКАЧИВАНИЕ POSTGRESQL

### Вариант 1: Официальный сайт (Рекомендуется)

1. Перейдите на сайт: https://www.postgresql.org/download/windows/
2. Нажмите "Download the installer"
3. Выберите версию **PostgreSQL 14** или новее
4. Скачайте установщик для Windows (x86-64)

**Прямая ссылка:** https://www.enterprisedb.com/downloads/postgres-postgresql-downloads

### Вариант 2: Через Chocolatey (если установлен)

```powershell
choco install postgresql
```

---

## 🔧 УСТАНОВКА POSTGRESQL

### Шаг 1: Запуск установщика

1. Запустите скачанный файл `postgresql-14-windows-x64.exe`
2. Нажмите "Next" на приветственном экране

### Шаг 2: Выбор компонентов

Оставьте все компоненты отмеченными:
- ✅ PostgreSQL Server
- ✅ pgAdmin 4 (графический интерфейс)
- ✅ Stack Builder
- ✅ Command Line Tools

Нажмите "Next"

### Шаг 3: Выбор директории

Оставьте путь по умолчанию:
```
C:\Program Files\PostgreSQL\14
```

Нажмите "Next"

### Шаг 4: Выбор директории для данных

Оставьте путь по умолчанию:
```
C:\Program Files\PostgreSQL\14\data
```

Нажмите "Next"

### Шаг 5: Установка пароля ⚠️ ВАЖНО!

**Это самый важный шаг!**

1. Введите пароль для пользователя `postgres`
2. **ЗАПОМНИТЕ ЭТОТ ПАРОЛЬ!** Он понадобится для подключения к базе данных
3. Рекомендуемый пароль для разработки: `postgres` или `admin123`

Нажмите "Next"

### Шаг 6: Выбор порта

Оставьте порт по умолчанию: **5432**

Нажмите "Next"

### Шаг 7: Локаль

Оставьте "Default locale"

Нажмите "Next"

### Шаг 8: Установка

1. Проверьте настройки
2. Нажмите "Next"
3. Дождитесь завершения установки (5-10 минут)
4. Снимите галочку "Launch Stack Builder at exit"
5. Нажмите "Finish"

---

## 🗄️ НАСТРОЙКА БАЗЫ ДАННЫХ

### Способ 1: Через pgAdmin (Графический интерфейс)

1. **Запустите pgAdmin 4**
   - Найдите в меню Пуск: "pgAdmin 4"
   - При первом запуске установите мастер-пароль (любой)

2. **Подключитесь к серверу**
   - В левой панели раскройте "Servers"
   - Кликните на "PostgreSQL 14"
   - Введите пароль, который установили при установке

3. **Создайте базу данных**
   - Правой кнопкой на "Databases"
   - Выберите "Create" → "Database..."
   - В поле "Database" введите: `gaming_shop`
   - Нажмите "Save"

✅ **База данных создана!**

### Способ 2: Через командную строку (psql)

1. **Откройте командную строку**
   - Нажмите Win + R
   - Введите: `cmd`
   - Нажмите Enter

2. **Подключитесь к PostgreSQL**
   ```bash
   "C:\Program Files\PostgreSQL\14\bin\psql.exe" -U postgres
   ```
   
3. **Введите пароль** (который установили при установке)

4. **Создайте базу данных**
   ```sql
   CREATE DATABASE gaming_shop;
   ```

5. **Проверьте создание**
   ```sql
   \l
   ```
   
   Вы должны увидеть `gaming_shop` в списке баз данных

6. **Выйдите**
   ```sql
   \q
   ```

✅ **База данных создана!**

---

## 🔌 ПОДКЛЮЧЕНИЕ К ПРОЕКТУ

### Шаг 1: Обновите файл .env

Откройте файл: `online-shop-gaming-devices/backend/.env`

Найдите строку:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/gaming_shop?schema=public"
```

Замените `password` на ваш пароль:
```env
DATABASE_URL="postgresql://postgres:ВАШ_ПАРОЛЬ@localhost:5432/gaming_shop?schema=public"
```

**Примеры:**

Если пароль `postgres`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/gaming_shop?schema=public"
```

Если пароль `admin123`:
```env
DATABASE_URL="postgresql://postgres:admin123@localhost:5432/gaming_shop?schema=public"
```

### Шаг 2: Примените миграции Prisma

Откройте терминал в директории проекта:

```bash
cd online-shop-gaming-devices/backend
npx prisma migrate dev --name init
```

Вы должны увидеть:
```
✔ Generated Prisma Client
✔ The migration has been created successfully
```

### Шаг 3: Сгенерируйте Prisma Client

```bash
npx prisma generate
```

Вы должны увидеть:
```
✔ Generated Prisma Client
```

✅ **Проект подключен к базе данных!**

---

## ✅ ПРОВЕРКА РАБОТЫ

### 1. Проверка подключения к PostgreSQL

```bash
"C:\Program Files\PostgreSQL\14\bin\psql.exe" -U postgres -d gaming_shop
```

Если подключение успешно, вы увидите:
```
gaming_shop=#
```

### 2. Проверка таблиц

В psql выполните:
```sql
\dt
```

Вы должны увидеть таблицы:
- User
- Product
- Order
- OrderItem
- FavoriteProduct

### 3. Запуск Backend

```bash
cd online-shop-gaming-devices/backend
npm run start:dev
```

Если все настроено правильно, вы увидите:
```
[Nest] Application successfully started
```

---

## 🔄 АЛЬТЕРНАТИВНЫЕ ВАРИАНТЫ

### Вариант 1: PostgreSQL через Docker

Если у вас установлен Docker:

```bash
docker run --name gaming-shop-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=gaming_shop -p 5432:5432 -d postgres:14
```

Затем используйте в `.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/gaming_shop?schema=public"
```

### Вариант 2: Облачная база данных (Бесплатно)

**Supabase** (рекомендуется для демо):

1. Зарегистрируйтесь на https://supabase.com
2. Создайте новый проект
3. Скопируйте Connection String
4. Вставьте в `.env`

**ElephantSQL** (бесплатный план):

1. Зарегистрируйтесь на https://www.elephantsql.com
2. Создайте новый instance (Tiny Turtle - бесплатно)
3. Скопируйте URL
4. Вставьте в `.env`

### Вариант 3: SQLite (Упрощенный вариант)

⚠️ **Требует изменения кода!**

Если PostgreSQL не устанавливается, можно использовать SQLite:

1. Измените `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}
```

2. Удалите `node_modules` и `package-lock.json`
3. Установите зависимости заново
4. Примените миграции

---

## 🆘 РЕШЕНИЕ ПРОБЛЕМ

### Проблема: "psql не является внутренней командой"

**Решение:** Добавьте PostgreSQL в PATH:

1. Откройте "Переменные среды"
2. В "Системные переменные" найдите "Path"
3. Нажмите "Изменить"
4. Добавьте: `C:\Program Files\PostgreSQL\14\bin`
5. Нажмите "ОК"
6. Перезапустите терминал

### Проблема: "password authentication failed"

**Решение:** Проверьте пароль в `.env` файле

### Проблема: "database does not exist"

**Решение:** Создайте базу данных `gaming_shop` через pgAdmin или psql

### Проблема: "port 5432 already in use"

**Решение:** 
1. Остановите другие экземпляры PostgreSQL
2. Или измените порт в настройках PostgreSQL

### Проблема: Служба PostgreSQL не запускается

**Решение:**
1. Откройте "Службы" (services.msc)
2. Найдите "postgresql-x64-14"
3. Нажмите "Запустить"

---

## 📚 ПОЛЕЗНЫЕ КОМАНДЫ

### Управление PostgreSQL

```bash
# Запуск службы
net start postgresql-x64-14

# Остановка службы
net stop postgresql-x64-14

# Перезапуск службы
net stop postgresql-x64-14 && net start postgresql-x64-14
```

### Работа с psql

```bash
# Подключение к базе
psql -U postgres -d gaming_shop

# Список баз данных
\l

# Список таблиц
\dt

# Описание таблицы
\d User

# Выход
\q
```

### Prisma команды

```bash
# Создание миграции
npx prisma migrate dev --name название_миграции

# Применение миграций
npx prisma migrate deploy

# Генерация клиента
npx prisma generate

# Открыть Prisma Studio (GUI для БД)
npx prisma studio

# Сброс базы данных
npx prisma migrate reset
```

---

## 📞 ПОДДЕРЖКА

Если возникли проблемы:

1. Проверьте, что служба PostgreSQL запущена
2. Проверьте правильность пароля в `.env`
3. Проверьте, что база данных `gaming_shop` создана
4. Проверьте логи ошибок в терминале

---

## ✅ ЧЕКЛИСТ УСТАНОВКИ

- [ ] PostgreSQL скачан
- [ ] PostgreSQL установлен
- [ ] Пароль для postgres установлен и записан
- [ ] pgAdmin 4 работает
- [ ] База данных `gaming_shop` создана
- [ ] Файл `.env` обновлен с правильным паролем
- [ ] Миграции Prisma применены (`npx prisma migrate dev`)
- [ ] Prisma Client сгенерирован (`npx prisma generate`)
- [ ] Backend запускается без ошибок

---

## 🎓 ЗАКЛЮЧЕНИЕ

После выполнения всех шагов:

1. ✅ PostgreSQL установлен и настроен
2. ✅ База данных создана
3. ✅ Проект подключен к базе данных
4. ✅ Можно запускать Backend и Frontend

**Время установки:** 15-20 минут

---

**Автор:** А.С. Испирян  
**Дата:** 03.05.2026  
**Версия:** 1.0
