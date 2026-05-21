/**
 * Контроллер администрирования
 * Обрабатывает HTTP запросы для управления системой
 * Автор: А.С. Испирян
 */

import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@prisma/client';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  /**
   * Создание нового администратора
   * POST /api/admin/create
   * Доступно только администраторам
   */
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post('create')
  async createAdmin(@Body() createAdminDto: CreateAdminDto) {
    return this.adminService.createAdmin(createAdminDto);
  }

  /**
   * Получение всех администраторов
   * GET /api/admin/all
   * Доступно администраторам и менеджерам
   */
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @Get('all')
  async getAllAdmins() {
    return this.adminService.getAllAdmins();
  }

  /**
   * Получение всех пользователей
   * GET /api/admin/users
   * Доступно администраторам и менеджерам
   */
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @Get('users')
  async getAllUsers() {
    return this.adminService.getAllUsers();
  }

  /**
   * Получение статистики
   * GET /api/admin/statistics
   * Доступно администраторам и менеджерам
   */
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @Get('statistics')
  async getStatistics() {
    return this.adminService.getStatistics();
  }
}
