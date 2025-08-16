// Inventory Management UI for managers/staff
'use client';
import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Alert, Dialog } from '@mui/material';
import PurchaseOrderForm from '../../purchase-orders/PurchaseOrderForm';
import { useTranslation } from '../../i18n';

interface Ingredient {
  id: string;
  name: string;
  unit: string;
  stock: number;
  minStock: number;
  expiryDate?: string;
}

type FormMode = 'add' | 'edit';

export default function InventoryManagePage() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<Partial<Ingredient>>({});
  const [formMode, setFormMode] = useState<FormMode>('add');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showPOForm, setShowPOForm] = useState(false);
  const { t, i18n } = useTranslation('common');
  const [lang, setLang] = useState(() => (i18n && typeof i18n.language === 'string' ? i18n.language : 'en'));
  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    if (i18n && typeof i18n.changeLanguage === 'function') {
      i18n.changeLanguage(newLang);
      setLang(newLang);
    } else {
      setLang(newLang);
    }
  };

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

  // Ensure inventory refreshes after PO dialog closes
  useEffect(() => {
    if (!showPOForm) {
      fetchIngredients();
    }
    // eslint-disable-next-line
  }, [showPOForm]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!form.name || !form.unit || !form.stock || !form.minStock) {
      setError('All fields except expiry date are required.');
      return;
    }
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
    let res, data;
    if (formMode === 'add') {
      try {
        res = await fetch(`${baseUrl}/inventory`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, stock: Number(form.stock), minStock: Number(form.minStock) }),
        });
        data = await res.json();
        if (res.ok) {
          setSuccess('Ingredient added!');
          setForm({});
          fetchIngredients();
        } else {
          setError(data.error || 'Failed to add ingredient');
        }
      } catch (err) {
        setError('Network or server error.');
      }
    } else if (formMode === 'edit' && editingId) {
      try {
        res = await fetch(`${baseUrl}/inventory/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, stock: Number(form.stock), minStock: Number(form.minStock) }),
        });
        data = await res.json();
        if (res.ok) {
          setSuccess('Ingredient updated!');
          setForm({});
          setFormMode('add');
          setEditingId(null);
          fetchIngredients();
        } else {
          setError(data.error || 'Failed to update ingredient');
        }
      } catch (err) {
        setError('Network or server error.');
      }
    }
  };

  const handleAddClick = () => {
    setShowForm(true);
    setFormMode('add');
    setForm({});
    setEditingId(null);
    setSuccess('');
    setError('');
  };

  const handleEdit = (ingredient: Ingredient) => {
    setForm({ ...ingredient, expiryDate: ingredient.expiryDate ? ingredient.expiryDate.slice(0, 10) : '' });
    setFormMode('edit');
    setEditingId(ingredient.id);
    setShowForm(true);
    setSuccess('');
    setError('');
  };

  const handleDelete = async (id: string) => {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
    const res = await fetch(`${baseUrl}/inventory/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setSuccess('Ingredient deleted!');
      fetchIngredients();
    } else {
      setError('Failed to delete ingredient');
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      {/* Language Switcher */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <select value={lang} onChange={handleLanguageChange} style={{ padding: '6px 12px', borderRadius: 4, border: '1px solid #ccc', fontSize: 16 }}>
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>
      </Box>
      <Typography variant="h4" gutterBottom>{t('Manage Inventory')}</Typography>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2, gap: 2 }}>
        <Button variant="outlined" color="secondary" onClick={() => setShowPOForm(true)}>
          {t('New Purchase Order')}
        </Button>
        {!showForm && (
          <Button variant="contained" color="primary" onClick={handleAddClick}>{t('Add Ingredient')}</Button>
        )}
      </Box>
      <Dialog open={showPOForm} onClose={() => setShowPOForm(false)} maxWidth="md" fullWidth>
        <PurchaseOrderForm onOrderCreated={() => {
          setShowPOForm(false);
          setPage(1); // Triggers useEffect to reload inventory in a React way
        }} />
      </Dialog>
      {showForm && (
        <Paper sx={{ p: 3, mb: 4, maxWidth: 500 }}>
          <Typography variant="h6" gutterBottom>{formMode === 'edit' ? t('Update Ingredient') : t('Add Ingredient')}</Typography>
          <form onSubmit={handleSubmit}>
            <TextField label={t('Name')} name="name" value={form.name || ''} onChange={handleChange} fullWidth margin="normal" required />
            {/* Unit dropdown with common units */}
            <TextField
              select
              label={t('Unit')}
              name="unit"
              value={form.unit || ''}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
              SelectProps={{ native: false }}
            >
              {['kg', 'g', 'l', 'ml', 'pcs', 'dozen', 'box', 'pack', 'tray', 'bottle', 'can', 'jar', 'tin', 'packet', 'carton', 'barrel', 'sachet', 'roll', 'sheet', 'piece', 'set', 'bundle', 'bag', 'cup', 'oz', 'lb'].map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </TextField>
            <TextField label={t('Stock')} name="stock" type="number" value={form.stock || ''} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label={t('Min Stock')} name="minStock" type="number" value={form.minStock || ''} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label={t('Expiry Date')} name="expiryDate" type="date" value={form.expiryDate || ''} onChange={handleChange} fullWidth margin="normal" InputLabelProps={{ shrink: true }} />
            <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>{formMode === 'edit' ? t('Update') : t('Save')}</Button>
            <Button onClick={() => { setShowForm(false); setForm({}); setFormMode('add'); setEditingId(null); setSuccess(''); setError(''); }} sx={{ mt: 2, ml: 2 }}>{t('Cancel')}</Button>
          </form>
          {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mt: 2 }}>{success}</Alert>}
        </Paper>
      )}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <TextField
          label={t('Search')}
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          size="small"
          sx={{ mr: 2 }}
        />
        <TextField
          label={t('Rows per page')}
          type="number"
          value={pageSize}
          onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}
          size="small"
          sx={{ width: 120 }}
          inputProps={{ min: 1 }}
        />
      </Box>
      <Typography variant="h6" gutterBottom>{t('Current Ingredients')}</Typography>
      {loading ? <CircularProgress /> : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>{t('Name')}</TableCell>
                <TableCell>{t('Unit')}</TableCell>
                <TableCell>{t('Stock')}</TableCell>
                <TableCell>{t('Min Stock')}</TableCell>
                <TableCell>{t('Expiry Date')}</TableCell>
                <TableCell>{t('Actions')}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {ingredients.map(ing => (
                <TableRow key={ing.id} sx={ing.stock < ing.minStock ? { backgroundColor: '#fff3e0' } : {}}>
                  <TableCell>{ing.name}</TableCell>
                  <TableCell>{ing.unit}</TableCell>
                  <TableCell>{ing.stock}</TableCell>
                  <TableCell>{ing.minStock}</TableCell>
                  <TableCell>{ing.expiryDate || '-'}</TableCell>
                  <TableCell>
                    <Button size="small" onClick={() => handleEdit(ing)}>{t('Edit')}</Button>
                    <Button size="small" color="error" onClick={() => handleDelete(ing.id)}>{t('Delete')}</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 2 }}>
        <Button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>{t('Previous')}</Button>
        <Typography sx={{ mx: 2 }}>{t('Page')} {page} {t('of')} {totalPages}</Typography>
        <Button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>{t('Next')}</Button>
export default InventoryManagePage;
      </Box>
    </Box>
  );
}
