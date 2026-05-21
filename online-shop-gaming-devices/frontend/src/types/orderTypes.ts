/**
 * Типы для заказов
 * Автор: А.С. Испирян
 */

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  product?: {
    id: string;
    name: string;
    images: string[];
  };
}

export interface Order {
  id: number;
  userId: number;
  status: string;
  total: number;
  address: string;
  comment?: string;
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
  updatedAt: Date;
  items: OrderItem[];
}

export interface CreateOrderDto {
  items: OrderItem[];
  address: string;
  comment?: string;
  name: string;
  email: string;
  phone: string;
}
