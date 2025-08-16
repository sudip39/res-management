// API route for CRM, Offers & Loyalty (dummy responses)
import { NextRequest, NextResponse } from 'next/server';

const dummyCustomers = [
  { id: 'c1', name: 'Ravi', phone: '9999999999', loyaltyPoints: 120 },
  { id: 'c2', name: 'Priya', phone: '8888888888', loyaltyPoints: 80 },
];

export async function GET(req: NextRequest) {
  return NextResponse.json({ customers: dummyCustomers });
}
