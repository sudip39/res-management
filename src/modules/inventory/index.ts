// Inventory Management module
// Handles stock tracking, alerts, batch/expiry, and waste management

import { Ingredient, Sweet, Batch } from '../../types';

// In-memory store (replace with DB integration later)
let ingredients: Ingredient[] = [];
let sweets: Sweet[] = [];
let batches: Batch[] = [];

// Add or update ingredient stock
export function upsertIngredient(ingredient: Ingredient) {
  const idx = ingredients.findIndex(i => i.id === ingredient.id);
  if (idx > -1) {
    ingredients[idx] = ingredient;
  } else {
    ingredients.push(ingredient);
  }
}

// Get all ingredients
export function getIngredients(): Ingredient[] {
  return ingredients;
}

// Get low-stock ingredients
export function getLowStockIngredients(): Ingredient[] {
  return ingredients.filter(i => i.stock <= i.minStock);
}

// Add or update sweet stock
export function upsertSweet(sweet: Sweet) {
  const idx = sweets.findIndex(s => s.id === sweet.id);
  if (idx > -1) {
    sweets[idx] = sweet;
  } else {
    sweets.push(sweet);
  }
}

// Get all sweets
export function getSweets(): Sweet[] {
  return sweets;
}

// Add a production batch
export function addBatch(batch: Batch) {
  batches.push(batch);
}

// Get all batches
export function getBatches(): Batch[] {
  return batches;
}

// Get expired items (ingredients or sweets)
export function getExpiredItems(today: string): { expiredIngredients: Ingredient[]; expiredSweets: Sweet[] } {
  const expiredIngredients = ingredients.filter(i => i.expiryDate && i.expiryDate < today);
  const expiredSweets = sweets.filter(s => s.expiryDate && s.expiryDate < today);
  return { expiredIngredients, expiredSweets };
}

// Track waste (simple version)
export interface WasteRecord {
  id: string;
  itemType: 'ingredient' | 'sweet';
  itemId: string;
  quantity: number;
  reason: string;
  recordedAt: string;
}

let wasteRecords: WasteRecord[] = [];

export function recordWaste(waste: WasteRecord) {
  wasteRecords.push(waste);
}

export function getWasteRecords(): WasteRecord[] {
  return wasteRecords;
}
