/**
 * Типы для пользователей
 * Автор: А.С. Испирян
 */

export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  phone: string;
  address: string;
  avatar: string;
  createdAt: Date;
  lastActiveAt: Date;
}

export interface UserInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
}
