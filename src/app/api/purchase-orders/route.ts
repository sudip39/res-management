// API route for Purchase Orders - create, receive, and auto-update inventory
import { NextRequest, NextResponse } from 'next/server';
import { upsertPurchaseOrder, getPurchaseOrders } from '../../../modules/suppliers';
import { upsertIngredient } from '../../../modules/inventory';
import { PurchaseOrder } from '../../../types';

// In-memory store for demo (replace with DB in production)
let purchaseOrders: PurchaseOrder[] = [];

export async function GET() {
  return NextResponse.json({ purchaseOrders });
}

// Forward POST to real backend API for purchase order creation (and inventory update)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const backendUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
    const res = await fetch(`${backendUrl}/purchase-orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json({ error: err.error || 'Failed to create purchase order' }, { status: res.status });
    }
    const order = await res.json();
    return NextResponse.json(order);
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PUT(req: NextRequest) {
  const data = await req.json();
  const idx = purchaseOrders.findIndex(po => po.id === data.id);
  if (idx === -1) return NextResponse.json({ success: false, error: 'Order not found' });
  // Update status
  purchaseOrders[idx].status = data.status;
  upsertPurchaseOrder(purchaseOrders[idx]);
  // If received, update inventory
  if (data.status === 'received') {
    for (const item of purchaseOrders[idx].items) {
      // For demo: just increment ingredient stock
      upsertIngredient({
        id: item.ingredientId,
        name: '', // Name not needed for update
        unit: '', // Unit not needed for update
        stock: item.quantity, // This will be handled in upsertIngredient logic
        minStock: 0,
      });
    }
  }
  return NextResponse.json({ success: true, order: purchaseOrders[idx] });
}
