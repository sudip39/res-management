// API route for Reporting & Analytics (dummy responses)
import { NextRequest, NextResponse } from 'next/server';

const dummyReports = [
  { id: 'rpt1', type: 'stock', generatedAt: '2025-08-16', data: { totalStock: 1000 } },
  { id: 'rpt2', type: 'sales', generatedAt: '2025-08-15', data: { totalSales: 50000 } },
];

export async function GET(req: NextRequest) {
  return NextResponse.json({ reports: dummyReports });
}
