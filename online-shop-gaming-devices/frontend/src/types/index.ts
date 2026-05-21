/**
 * Типы данных для приложения
 * Автор: А.С. Испирян
 */

// Роли пользователей
export enum UserRole {
  CLIENT = 'CLIENT',
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  SALES_MANAGER = 'SALES_MANAGER',
  CONTENT_MANAGER = 'CONTENT_MANAGER',
}

// Статусы заказов
export enum OrderStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

// Интерфейс пользователя
export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  address?: string;
  createdAt: Date;
  lastActiveAt: Date;
}

// Интерфейс товара
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  specifications: Record<string, any>;
  images: string[];
  rating: number;
  createdAt: Date;
  createdBy: {
    id: string;
    name: string;
  };
}

// Интерфейс элемента заказа
export interface OrderItem {
  id: number;
  productId: string;
  quantity: number;
  price: number;
  product: Product;
}

// Интерфейс заказа
export interface Order {
  id: number;
  userId: number;
  status: OrderStatus;
  total: number;
  address: string;
  name: string;
  email: string;
  phone: string;
  comment?: string;
  createdAt: Date;
  updatedAt: Date;
  items: OrderItem[];
}

// Интерфейс для создания товара
export interface ProductFormData {
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  specifications: Record<string, any>;
  images: File[];
}

// Интерфейс фильтров товаров
export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Интерфейс для создания заказа
export interface CreateOrderDto {
  userId: number;
  items: {
    productId: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  address: string;
  name: string;
  email: string;
  phone: string;
  comment?: string;
}
