// API route for Sales & Billing (dummy responses)
import { NextRequest, NextResponse } from 'next/server';

const dummySales = [
  { id: 's1', items: [{ sweetId: 'sw1', quantity: 2, price: 100 }], total: 200, paymentMethod: 'cash', createdAt: '2025-08-16' },
  { id: 's2', items: [{ sweetId: 'sw2', quantity: 1, price: 150 }], total: 150, paymentMethod: 'upi', createdAt: '2025-08-15' },
];

export async function GET(req: NextRequest) {
  // Return all sales (dummy)
  return NextResponse.json({ sales: dummySales });
}
