/**
 * Типы для товаров
 * Автор: А.С. Испирян
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  specifications: Record<string, any>;
  images: string[];
  createdAt: Date;
  createdBy: {
    id: string;
    name: string;
  };
  rating: number;
}

export interface ProductFormData {
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  specifications: Record<string, string>;
  images: File[];
}

export interface Device {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  specifications: Record<string, any>;
  images: string[];
  rating: number;
}

export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
