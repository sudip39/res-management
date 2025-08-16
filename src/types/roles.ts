// User roles and permissions for Sweet Shop Inventory Management

export enum UserRole {
  Admin = 'admin',
  StoreStaff = 'store_staff',
  KitchenStaff = 'kitchen_staff',
  Cashier = 'cashier',
  PurchaseManager = 'purchase_manager',
  Accountant = 'accountant',
}

export const RoleDescriptions: Record<UserRole, string> = {
  [UserRole.Admin]: 'Configuration, user management, access control, system-wide reporting',
  [UserRole.StoreStaff]: 'Stock updates, production, wastage, expiry handling',
  [UserRole.KitchenStaff]: 'Production, kitchen consumption, returns, rejected batches',
  [UserRole.Cashier]: 'Sales, billing, customer management',
  [UserRole.PurchaseManager]: 'Supplier management, purchase orders, reconciliations',
  [UserRole.Accountant]: 'Financial reports, GST, stock reconciliation',
};
