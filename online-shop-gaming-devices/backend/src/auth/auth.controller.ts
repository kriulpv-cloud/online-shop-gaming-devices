/**
 * Контроллер аутентификации
 * Обрабатывает HTTP запросы для регистрации, входа и получения профиля
 * Автор: А.С. Испирян
 */

import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Вход пользователя
   * POST /api/auth/login
   * @param loginDto - Данные для входа (email, password)
   * @returns JWT токен и информация о пользователе
   */
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateUser(loginDto.email, loginDto.password);
    return this.authService.login(user);
  }

  /**
   * Регистрация нового пользователя
   * POST /api/auth/register
   * @param registerDto - Данные для регистрации (email, password, name, role)
   * @returns JWT токен и информация о пользователе
   */
  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(
      registerDto.email,
      registerDto.password,
      registerDto.name,
      registerDto.role || 'CLIENT',
    );
  }

  /**
   * Получение профиля текущего пользователя
   * GET /api/auth/profile
   * Требует JWT токен в заголовке Authorization
   * @param req - Объект запроса с данными пользователя
   * @returns Данные пользователя из токена
   */
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }
}
