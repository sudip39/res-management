// API route for deleting/updating a single ingredient (proxy to backend)
import { NextRequest, NextResponse } from 'next/server';

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  const backendUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
  const res = await fetch(`${backendUrl}/inventory/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    return NextResponse.json({ error: err.error || 'Failed to delete ingredient' }, { status: res.status });
  }
  return NextResponse.json({ success: true });
}
