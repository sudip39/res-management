// Purchase Orders Page - Create and receive purchase orders, auto-update inventory
'use client';
import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, MenuItem, Select, CircularProgress, Alert } from '@mui/material';

interface Supplier { id: string; name: string; }
interface Ingredient { id: string; name: string; }
interface PurchaseOrderItem { ingredientId: string; quantity: number; price: number; }
interface PurchaseOrder {
  id: string;
  supplierId: string;
  items: PurchaseOrderItem[];
  status: string;
  createdAt: string;
}

export default function PurchaseOrdersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<{ supplierId?: string; items: PurchaseOrderItem[] }>({ items: [] });
  const [item, setItem] = useState<Partial<PurchaseOrderItem>>({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('/api/suppliers').then(res => res.json()),
      fetch('/api/inventory').then(res => res.json()),
    ]).then(([sup, inv]) => {
      setSuppliers(sup.suppliers || []);
      setIngredients(inv.ingredients || []);
      setLoading(false);
    });
    fetch('/api/suppliers').then(res => res.json()).then(data => setOrders(data.purchaseOrders || []));
  }, []);

  const addItem = () => {
    if (!item.ingredientId || !item.quantity || !item.price) return;
    setForm(f => ({ ...f, items: [...(f.items || []), { ...item, quantity: Number(item.quantity), price: Number(item.price) } as PurchaseOrderItem] }));
    setItem({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!form.supplierId || !form.items.length) {
      setError('Supplier and at least one item required.');
      return;
    }
    const res = await fetch('/api/suppliers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form }),
    });
    const data = await res.json();
    if (data.success) {
      setSuccess('Purchase order created!');
      setOrders(prev => [...prev, data.order]);
      setForm({ items: [] });
    } else {
      setError(data.error || 'Failed to create order');
    }
  };

  const receiveOrder = async (orderId: string) => {
    setError(''); setSuccess('');
    const res = await fetch(`/api/suppliers`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: orderId, status: 'received' }),
    });
    const data = await res.json();
    if (data.success) {
      setSuccess('Order received and inventory updated!');
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'received' } : o));
    } else {
      setError(data.error || 'Failed to receive order');
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>Purchase Orders</Typography>
      <Paper sx={{ p: 3, mb: 4, maxWidth: 600 }}>
        <Typography variant="h6" gutterBottom>Create Purchase Order</Typography>
        <form onSubmit={handleSubmit}>
          <Select
            name="supplierId"
            value={form.supplierId || ''}
            onChange={e => setForm(f => ({ ...f, supplierId: e.target.value }))}
            displayEmpty
            fullWidth
            sx={{ mb: 2 }}
            required
          >
            <MenuItem value="" disabled>Select Supplier</MenuItem>
            {suppliers.map(s => <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>)}
          </Select>
          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <Select
              name="ingredientId"
              value={item.ingredientId || ''}
              onChange={e => setItem(i => ({ ...i, ingredientId: e.target.value }))}
              displayEmpty
              sx={{ flex: 2 }}
            >
              <MenuItem value="" disabled>Select Ingredient</MenuItem>
              {ingredients.map(i => <MenuItem key={i.id} value={i.id}>{i.name}</MenuItem>)}
            </Select>
            <TextField
              label="Quantity"
              name="quantity"
              type="number"
              value={item.quantity || ''}
              onChange={e => setItem(i => ({ ...i, quantity: e.target.value }))}
              sx={{ flex: 1 }}
            />
            <TextField
              label="Price"
              name="price"
              type="number"
              value={item.price || ''}
              onChange={e => setItem(i => ({ ...i, price: e.target.value }))}
              sx={{ flex: 1 }}
            />
            <Button onClick={addItem} variant="outlined">Add</Button>
          </Box>
          <Box sx={{ mb: 2 }}>
            {form.items && form.items.length > 0 && (
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Ingredient</TableCell>
                    <TableCell>Qty</TableCell>
                    <TableCell>Price</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {form.items.map((it, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{ingredients.find(i => i.id === it.ingredientId)?.name || it.ingredientId}</TableCell>
                      <TableCell>{it.quantity}</TableCell>
                      <TableCell>{it.price}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Box>
          <Button type="submit" variant="contained" color="primary">Create Order</Button>
        </form>
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mt: 2 }}>{success}</Alert>}
      </Paper>
      <Typography variant="h6" gutterBottom>Existing Purchase Orders</Typography>
      {loading ? <CircularProgress /> : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Supplier</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map(po => (
                <TableRow key={po.id}>
                  <TableCell>{po.id}</TableCell>
                  <TableCell>{suppliers.find(s => s.id === po.supplierId)?.name || po.supplierId}</TableCell>
                  <TableCell>{po.status}</TableCell>
                  <TableCell>{po.createdAt}</TableCell>
                  <TableCell>
                    {po.status === 'pending' && <Button onClick={() => receiveOrder(po.id)} variant="contained" color="success">Mark Received</Button>}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}
