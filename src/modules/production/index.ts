// Production & Recipe Management module
// Handles recipes, BOM, production planning, and shelf-life

import { Recipe, Batch } from '../../types';

// In-memory store (replace with DB integration later)
let recipes: Recipe[] = [];
let batches: Batch[] = [];

// Add or update a recipe
export function upsertRecipe(recipe: Recipe) {
  const idx = recipes.findIndex(r => r.id === recipe.id);
  if (idx > -1) {
    recipes[idx] = recipe;
  } else {
    recipes.push(recipe);
  }
}

// Get all recipes
export function getRecipes(): Recipe[] {
  return recipes;
}

// Plan a production batch
export function planBatch(batch: Batch) {
  batches.push(batch);
}

// Get all batches
export function getBatches(): Batch[] {
  return batches;
}
