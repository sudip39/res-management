// Shared types for Sweet Shop Inventory Management

export type UserRole =
  | 'admin'
  | 'store_staff'
  | 'kitchen_staff'
  | 'cashier'
  | 'purchase_manager'
  | 'accountant';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
}

export interface Ingredient {
  id: string;
  name: string;
  unit: string;
  stock: number;
  minStock: number;
  expiryDate?: string;
}

export interface Sweet {
  id: string;
  name: string;
  recipeId: string;
  batchId?: string;
  stock: number;
  expiryDate?: string;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: Array<{ ingredientId: string; quantity: number }>;
  yield: number;
  shelfLifeDays: number;
}

export interface Batch {
  id: string;
  sweetId: string;
  producedAt: string;
  expiryDate: string;
  quantity: number;
}

export interface Sale {
  id: string;
  items: Array<{ sweetId: string; quantity: number; price: number }>;
  total: number;
  paymentMethod: 'cash' | 'upi' | 'card' | 'wallet' | 'coupon';
  customerId?: string;
  createdAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  address?: string;
}

export interface PurchaseOrder {
  id: string;
  supplierId: string;
  items: Array<{ ingredientId: string; quantity: number; price: number }>;
  status: 'pending' | 'received' | 'cancelled';
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  loyaltyPoints: number;
}

export interface Report {
  id: string;
  type: 'stock' | 'sales' | 'wastage' | 'financial';
  generatedAt: string;
  data: any;
}
