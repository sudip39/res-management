// API route for Branches (dummy responses)
import { NextRequest, NextResponse } from 'next/server';

const dummyBranches = [
  { id: 'b1', name: 'Main Branch', location: 'Downtown', manager: 'Ravi' },
  { id: 'b2', name: 'Outlet 2', location: 'Market', manager: 'Priya' },
];

export async function GET(req: NextRequest) {
  return NextResponse.json({ branches: dummyBranches });
}
