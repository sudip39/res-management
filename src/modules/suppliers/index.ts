// Supplier & Purchase Management module
// Handles supplier records, purchase orders, and stock reconciliation

import { Supplier, PurchaseOrder } from '../../types';

let suppliers: Supplier[] = [];
let purchaseOrders: PurchaseOrder[] = [];

export function upsertSupplier(supplier: Supplier) {
  const idx = suppliers.findIndex(s => s.id === supplier.id);
  if (idx > -1) {
    suppliers[idx] = supplier;
  } else {
    suppliers.push(supplier);
  }
}

export function getSuppliers(): Supplier[] {
  return suppliers;
}

export function upsertPurchaseOrder(po: PurchaseOrder) {
  const idx = purchaseOrders.findIndex(p => p.id === po.id);
  if (idx > -1) {
    purchaseOrders[idx] = po;
  } else {
    purchaseOrders.push(po);
  }
}

export function getPurchaseOrders(): PurchaseOrder[] {
  return purchaseOrders;
}
