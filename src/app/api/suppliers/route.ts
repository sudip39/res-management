// API route for Supplier & Purchase Management (dummy responses)
import { NextRequest, NextResponse } from 'next/server';

const dummySuppliers = [
  { id: 'sup1', name: 'ABC Dairy', contact: '1234567890', address: 'Main Road' },
  { id: 'sup2', name: 'XYZ Sugar', contact: '9876543210', address: 'Market Area' },
];

const dummyPurchaseOrders = [
  { id: 'po1', supplierId: 'sup1', items: [{ ingredientId: '1', quantity: 10, price: 500 }], status: 'pending', createdAt: '2025-08-16' },
];

// Forward GET to real backend API for suppliers and purchase orders
export async function GET(req: NextRequest) {
  const backendUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
  // Fetch suppliers
  const suppliersRes = await fetch(`${backendUrl}/suppliers`);
  let suppliers = [];
  if (suppliersRes.ok) {
    const data = await suppliersRes.json();
    suppliers = Array.isArray(data) ? data : data.suppliers || data.items || [];
  }
  // Fetch purchase orders (optional, if needed for this API route)
  let purchaseOrders = [];
  try {
    const poRes = await fetch(`${backendUrl}/purchase-orders`);
    if (poRes.ok) {
      const poData = await poRes.json();
      purchaseOrders = Array.isArray(poData) ? poData : poData.purchaseOrders || poData.items || [];
    }
  } catch {}
  return NextResponse.json({ suppliers, purchaseOrders });
}

// POST: Forward supplier creation to real backend
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // Forward to backend API
    const backendUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
    const res = await fetch(`${backendUrl}/suppliers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json({ error: err.error || 'Failed to add supplier' }, { status: res.status });
    }
    const supplier = await res.json();
    return NextResponse.json(supplier);
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
