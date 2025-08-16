// API route for Production & Recipe Management (dummy responses)
import { NextRequest, NextResponse } from 'next/server';

const dummyRecipes = [
  { id: 'r1', name: 'Rasgulla', ingredients: [{ ingredientId: '1', quantity: 2 }], yield: 20, shelfLifeDays: 3 },
  { id: 'r2', name: 'Barfi', ingredients: [{ ingredientId: '2', quantity: 1 }], yield: 10, shelfLifeDays: 5 },
];

export async function GET(req: NextRequest) {
  // Return all recipes (dummy)
  return NextResponse.json({ recipes: dummyRecipes });
}

export async function POST(req: NextRequest) {
  // Accept recipe data, but just return success (dummy)
  const data = await req.json();
  return NextResponse.json({ success: true, received: data });
}
