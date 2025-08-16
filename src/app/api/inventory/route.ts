// API route for Inventory Management (dummy responses for now)
import { NextRequest, NextResponse } from 'next/server';

// Forward GET and POST to real backend API
export async function GET(req: NextRequest) {
  const backendUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
  const res = await fetch(`${backendUrl}/inventory`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    return NextResponse.json({ error: err.error || 'Failed to fetch inventory' }, { status: res.status });
  }
  const data = await res.json();
  // Always return { items: [...] } for frontend compatibility
  let items = [];
  if (Array.isArray(data)) {
    items = data;
  } else if (Array.isArray(data.items)) {
    items = data.items;
  } else if (Array.isArray(data.ingredients)) {
    items = data.ingredients;
  }
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const backendUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
    const res = await fetch(`${backendUrl}/inventory`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json({ error: err.error || 'Failed to add product' }, { status: res.status });
    }
    const product = await res.json();
    return NextResponse.json(product);
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
