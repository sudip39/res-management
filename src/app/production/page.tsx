// Production Page - Fetches and displays recipes from the API
'use client';
import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, CircularProgress } from '@mui/material';

type Recipe = {
  id: string;
  name: string;
  ingredients: { ingredientId: string; quantity: number }[];
  yield: number;
  shelfLifeDays: number;
};

export default function ProductionPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/production')
      .then(res => res.json())
      .then(data => {
        setRecipes(data.recipes || []);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: 32 }}>
      <Typography variant="h4" gutterBottom>Production & Recipes</Typography>
      {loading ? (
        <CircularProgress />
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Yield</TableCell>
                <TableCell>Shelf Life (days)</TableCell>
                <TableCell>Ingredients</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recipes.map(recipe => (
                <TableRow key={recipe.id}>
                  <TableCell>{recipe.name}</TableCell>
                  <TableCell>{recipe.yield}</TableCell>
                  <TableCell>{recipe.shelfLifeDays}</TableCell>
                  <TableCell>
                    {recipe.ingredients.map((ing, idx) => (
                      <span key={idx} style={{ marginRight: 8 }}>
                        {ing.ingredientId}: {ing.quantity}
                      </span>
                    ))}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
}
