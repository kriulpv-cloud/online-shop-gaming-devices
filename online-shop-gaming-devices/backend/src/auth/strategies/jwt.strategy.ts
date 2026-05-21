/**
 * JWT стратегия для Passport
 * Извлекает и верифицирует JWT токен из заголовка запроса
 * Автор: А.С. Испирян
 */

import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      // Извлечение токена из заголовка Authorization как Bearer token
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // Не игнорировать истекшие токены
      ignoreExpiration: false,
      // Секретный ключ для верификации подписи токена
      secretOrKey: configService.get<string>('JWT_SECRET') || 'your-secret-key-here',
    });
  }

  /**
   * Валидация payload токена
   * Вызывается автоматически после успешной верификации токена
   * @param payload - Данные из токена
   * @returns Объект пользователя, который будет доступен в req.user
   */
  async validate(payload: any) {
    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  }
}
