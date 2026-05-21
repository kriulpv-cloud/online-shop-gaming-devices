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
