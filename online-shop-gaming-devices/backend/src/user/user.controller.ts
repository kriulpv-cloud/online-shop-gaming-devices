/**
 * Контроллер управления пользователями
 * Обрабатывает HTTP запросы для работы с профилями
 * Автор: А.С. Испирян
 */

import { Controller, Get, Patch, Body, UseGuards, Request, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto, ChangePasswordDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  /**
   * Получение данных текущего пользователя
   * GET /api/user/profile
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getUserData(@Request() req) {
    return this.userService.getUserData(req.user.userId);
  }

  /**
   * Обновление данных пользователя
   * PATCH /api/user/profile
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Patch('profile')
  async updateUserData(@Request() req, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.updateUserData(req.user.userId, updateUserDto);
  }

  /**
   * Изменение пароля
   * PATCH /api/user/change-password
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Patch('change-password')
  async changePassword(@Request() req, @Body() changePasswordDto: ChangePasswordDto) {
    return this.userService.changePassword(
      req.user.userId,
      changePasswordDto.newPassword,
      changePasswordDto.oldPassword,
    );
  }

  /**
   * Получение информации о пользователе
   * GET /api/user/info/:userId
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Get('info/:userId')
  async getUserInfo(@Param('userId') userId: string) {
    return this.userService.getUserInfo(userId);
  }

  /**
   * Обновление информации о пользователе
   * PATCH /api/user/update-info
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Patch('update-info')
  async updateUserInfo(@Request() req, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.updateUserInfo(req.user.userId, updateUserDto);
  }

  /**
   * Получение заказов пользователя
   * GET /api/user/orders
   * Требует авторизации
   */
  @UseGuards(JwtAuthGuard)
  @Get('orders')
  async getUserOrders(@Request() req) {
    return this.userService.getUserOrders(req.user.userId);
  }
}
