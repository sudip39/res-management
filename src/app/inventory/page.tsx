// Inventory Page - Fetches and displays inventory from the API
'use client';
import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, CircularProgress, TextField, Button } from '@mui/material';

type Ingredient = {
  id: string;
  name: string;
  unit: string;
  stock: number;
  minStock: number;
  expiryDate?: string;
};

export default function InventoryPage() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');

  const fetchIngredients = async (opts?: { page?: number; pageSize?: number; search?: string }) => {
    setLoading(true);
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
    const query = new URLSearchParams({
      page: String(opts?.page ?? page),
      pageSize: String(opts?.pageSize ?? pageSize),
      search: opts?.search ?? search,
    });
    try {
      const res = await fetch(`${baseUrl}/inventory?${query.toString()}`);
      const data = await res.json();
      if (data && data.items) {
        setIngredients(data.items);
        setTotalPages(data.totalPages || 1);
      } else if (Array.isArray(data)) {
        setIngredients(data);
        setTotalPages(1);
      } else {
        setIngredients([]);
        setTotalPages(1);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIngredients();
    // eslint-disable-next-line
  }, [page, pageSize, search]);

  return (
    <div style={{ padding: 32 }}>
      <Typography variant="h4" gutterBottom>Inventory</Typography>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
        <TextField
          label="Search"
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          size="small"
          style={{ marginRight: 16 }}
        />
        <TextField
          label="Rows per page"
          type="number"
          value={pageSize}
          onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}
          size="small"
          style={{ width: 120 }}
          inputProps={{ min: 1 }}
        />
      </div>
      {loading ? (
        <CircularProgress />
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Unit</TableCell>
                  <TableCell>Stock</TableCell>
                  <TableCell>Min Stock</TableCell>
                  <TableCell>Expiry Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {ingredients.map(ing => (
                  <TableRow key={ing.id} style={ing.stock <= ing.minStock ? { background: '#ffebee' } : {}}>
                    <TableCell>{ing.name}</TableCell>
                    <TableCell>{ing.unit}</TableCell>
                    <TableCell>{ing.stock}</TableCell>
                    <TableCell>{ing.minStock}</TableCell>
                    <TableCell>{ing.expiryDate || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 16 }}>
            <Button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Previous</Button>
            <Typography style={{ margin: '0 16px' }}>Page {page} of {totalPages}</Typography>
            <Button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</Button>
          </div>
        </>
      )}
    </div>
  );
}
