// PurchaseOrderForm.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { Box, Button, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem, Select, TextField, Typography, Paper, Alert, IconButton, Autocomplete } from '@mui/material';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

interface Supplier {
  id: string;
  name: string;
  contact?: string;
  address?: string;
}

interface Ingredient {
  id: string;
  name: string;
  unit: string;
}

interface PurchaseOrderFormProps {
  onOrderCreated?: () => void;
}

export default function PurchaseOrderForm({ onOrderCreated }: PurchaseOrderFormProps) {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [selectedSupplier, setSelectedSupplier] = useState<string>('');
  const [showAddSupplier, setShowAddSupplier] = useState(false);
  const [newSupplier, setNewSupplier] = useState({ name: '', contact: '', address: '' });
  const [supplierError, setSupplierError] = useState('');
  const [success, setSuccess] = useState('');
  const [step, setStep] = useState(0);
  const steps = ['Supplier', 'Products', 'Review'];
  // Products
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [items, setItems] = useState([{ ingredientId: '', quantity: 1, unitPrice: '', expiryDate: '' }]);
  const [itemError, setItemError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', unit: '', stock: 0, minStock: 0, expiryDate: '' });
  const [productError, setProductError] = useState('');

  // Fetch suppliers and ingredients on mount
  useEffect(() => {
    fetchSuppliers();
    fetchIngredients();
  }, []);

  // Use Next.js API routes as proxy to backend
  const fetchSuppliers = async () => {
    const res = await fetch('/api/suppliers');
    const data = await res.json();
    setSuppliers(Array.isArray(data) ? data : data.suppliers || []);
  };

  const fetchIngredients = async () => {
    const res = await fetch('/api/inventory');
    const data = await res.json();
    setIngredients(Array.isArray(data) ? data : data.items || []);
  };

  const handleAddSupplier = async (e: React.FormEvent) => {
    e.preventDefault();
    setSupplierError('');
    if (!newSupplier.name) {
      setSupplierError('Name is required');
      return;
    }
    const res = await fetch('/api/suppliers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSupplier),
    });
    if (res.ok) {
      const supplier = await res.json();
      setSuppliers(prev => [...prev, supplier]);
      setSelectedSupplier(supplier.id);
      setShowAddSupplier(false);
      setNewSupplier({ name: '', contact: '', address: '' });
      setSuccess('Supplier added!');
    } else {
      const err = await res.json();
      setSupplierError(err.error || 'Failed to add supplier');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setProductError('');
    if (!newProduct.name || !newProduct.unit) {
      setProductError('Name and unit are required');
      return;
    }
    const res = await fetch('/api/inventory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newProduct, stock: Number(newProduct.stock), minStock: Number(newProduct.minStock) }),
    });
    if (res.ok) {
      const product = await res.json();
      setIngredients(prev => [...prev, product]);
      // Set the last item in items to this new product
      setItems(items => items.map((item, idx, arr) => idx === arr.length - 1 ? { ...item, ingredientId: product.id } : item));
      setShowAddProduct(false);
      setNewProduct({ name: '', unit: '', stock: 0, minStock: 0, expiryDate: '' });
    } else {
      const err = await res.json();
      setProductError(err.error || 'Failed to add product');
    }
  };

  // Product Items
  const handleItemChange = (idx: number, field: string, value: any) => {
    setItems(items => items.map((item, i) => i === idx ? { ...item, [field]: value } : item));
  };
  const handleAddItem = () => {
    setItems(items => [...items, { ingredientId: '', quantity: 1, unitPrice: '', expiryDate: '' }]);
  };
  const handleRemoveItem = (idx: number) => {
    setItems(items => items.filter((_, i) => i !== idx));
  };

  // Stepper Navigation
  const handleNext = () => {
    if (step === 0 && !selectedSupplier) {
      setSupplierError('Please select a supplier');
      return;
    }
    if (step === 1) {
      if (items.some(item => !item.ingredientId || !item.quantity || !item.unitPrice)) {
        setItemError('All product fields are required');
        return;
      }
      setItemError('');
    }
    setStep(s => s + 1);
  };
  const handleBack = () => setStep(s => s - 1);

  // Submit
  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    setSuccess('');
    const payload = {
      supplierId: selectedSupplier,
      items: items.map(i => ({ ...i, quantity: Number(i.quantity), unitPrice: Number(i.unitPrice) })),
      status: 'received',
    };
    const res = await fetch('/api/purchase-orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setSuccess('Purchase order created and inventory updated!');
      setStep(0);
      setSelectedSupplier('');
      setItems([{ ingredientId: '', quantity: 1, unitPrice: '', expiryDate: '' }]);
      fetchIngredients(); // Refresh product list immediately
      if (onOrderCreated) onOrderCreated();
    } else {
      const err = await res.json();
      setError(err.error || 'Failed to create purchase order');
    }
    setSubmitting(false);
  };

  return (
    <Paper sx={{ p: 3, mb: 4, maxWidth: 700 }}>
      <Stepper activeStep={step} sx={{ mb: 3 }}>
        {steps.map(label => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
      </Stepper>
      {step === 0 && (
        <Box>
          <Typography>Select Supplier</Typography>
          <Select
            value={selectedSupplier}
            onChange={e => setSelectedSupplier(e.target.value as string)}
            displayEmpty
            fullWidth
            sx={{ mb: 2 }}
          >
            <MenuItem value="" disabled>Select supplier...</MenuItem>
            {suppliers.map(s => (
              <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
            ))}
          </Select>
          <Button onClick={() => setShowAddSupplier(true)} sx={{ mb: 2 }}>Add Supplier</Button>
          <Dialog open={showAddSupplier} onClose={() => setShowAddSupplier(false)}>
            <DialogTitle>Add Supplier</DialogTitle>
            <form onSubmit={handleAddSupplier}>
              <DialogContent>
                <TextField label="Name" value={newSupplier.name} onChange={e => setNewSupplier({ ...newSupplier, name: e.target.value })} fullWidth required sx={{ mb: 2 }} />
                <TextField label="Contact" value={newSupplier.contact} onChange={e => setNewSupplier({ ...newSupplier, contact: e.target.value })} fullWidth sx={{ mb: 2 }} />
                <TextField label="Address" value={newSupplier.address} onChange={e => setNewSupplier({ ...newSupplier, address: e.target.value })} fullWidth />
                {supplierError && <Alert severity="error" sx={{ mt: 2 }}>{supplierError}</Alert>}
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setShowAddSupplier(false)}>Cancel</Button>
                <Button type="submit" variant="contained">Add</Button>
              </DialogActions>
            </form>
          </Dialog>
          {supplierError && <Alert severity="error" sx={{ mt: 2 }}>{supplierError}</Alert>}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button variant="contained" onClick={handleNext} disabled={!selectedSupplier}>Next</Button>
          </Box>
        </Box>
      )}
      {step === 1 && (
        <Box>
          <Typography sx={{ mb: 2 }}>Add Products</Typography>
          {items.map((item, idx) => (
            <Box key={idx} sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
              <Select
                value={item.ingredientId}
                onChange={e => handleItemChange(idx, 'ingredientId', e.target.value)}
                displayEmpty
                sx={{ minWidth: 180 }}
                renderValue={selected => {
                  if (!selected) return 'Select product...';
                  const found = ingredients.find(i => i.id === selected);
                  return found ? `${found.name} (${found.unit})` : 'Select product...';
                }}
              >
                <MenuItem value="" disabled>Select product...</MenuItem>
                {ingredients.map(ing => (
                  <MenuItem key={ing.id} value={ing.id}>{ing.name} ({ing.unit})</MenuItem>
                ))}
                <MenuItem value="__add__" onClick={() => setShowAddProduct(true)} style={{ color: '#1976d2', fontWeight: 500 }}>
                  + Add New Product
                </MenuItem>
              </Select>
              <TextField
                label="Quantity"
                type="number"
                value={item.quantity}
                onChange={e => handleItemChange(idx, 'quantity', e.target.value)}
                sx={{ width: 100 }}
                inputProps={{ min: 1 }}
              />
              <TextField
                label="Unit Price"
                type="number"
                value={item.unitPrice}
                onChange={e => handleItemChange(idx, 'unitPrice', e.target.value)}
                sx={{ width: 120 }}
                inputProps={{ min: 0 }}
              />
              <TextField
                label="Expiry Date"
                type="date"
                value={item.expiryDate}
                onChange={e => handleItemChange(idx, 'expiryDate', e.target.value)}
                sx={{ width: 160 }}
                InputLabelProps={{ shrink: true }}
              />
              <IconButton onClick={() => handleRemoveItem(idx)} disabled={items.length === 1}><DeleteIcon /></IconButton>
            </Box>
          ))}
          <Button startIcon={<AddIcon />} onClick={handleAddItem} sx={{ mb: 2 }}>Add Product</Button>
          {itemError && <Alert severity="error" sx={{ mb: 2 }}>{itemError}</Alert>}
          <Dialog open={showAddProduct} onClose={() => setShowAddProduct(false)}>
            <DialogTitle>Add Product</DialogTitle>
            <form onSubmit={handleAddProduct}>
              <DialogContent>
                <TextField label="Name" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} fullWidth required sx={{ mb: 2 }} />
                {/* Unit Autocomplete with common units */}
                <Autocomplete
                  options={["kg", "g", "l", "ml", "pcs", "dozen", "box", "pack", "tray", "bottle", "can", "jar", "tin", "packet", "carton", "barrel", "sachet", "roll", "sheet", "piece", "set", "bundle", "bag", "cup", "oz", "lb"]}
                  value={newProduct.unit || ''}
                  onChange={(_, value) => setNewProduct({ ...newProduct, unit: value || '' })}
                  renderInput={(params) => (
                    <TextField {...params} label="Unit" required fullWidth sx={{ mb: 2 }} />
                  )}
                  freeSolo
                />
                <TextField label="Stock" type="number" value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: Number(e.target.value) })} fullWidth sx={{ mb: 2 }} />
                <TextField label="Min Stock" type="number" value={newProduct.minStock} onChange={e => setNewProduct({ ...newProduct, minStock: Number(e.target.value) })} fullWidth sx={{ mb: 2 }} />
                <TextField label="Expiry Date" type="date" value={newProduct.expiryDate} onChange={e => setNewProduct({ ...newProduct, expiryDate: e.target.value })} fullWidth InputLabelProps={{ shrink: true }} />
                {productError && <Alert severity="error" sx={{ mt: 2 }}>{productError}</Alert>}
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setShowAddProduct(false)}>Cancel</Button>
                <Button type="submit" variant="contained">Add</Button>
              </DialogActions>
            </form>
          </Dialog>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
            <Button onClick={handleBack}>Back</Button>
            <Button variant="contained" onClick={handleNext}>Next</Button>
          </Box>
        </Box>
      )}
      {step === 2 && (
        <Box>
          <Typography sx={{ mb: 2 }}>Review Order</Typography>
          <Typography>Supplier: {suppliers.find(s => s.id === selectedSupplier)?.name}</Typography>
          <Box sx={{ mt: 2, mb: 2 }}>
            {items.map((item, idx) => {
              const ing = ingredients.find(i => i.id === item.ingredientId);
              return (
                <Box key={idx} sx={{ mb: 1 }}>
                  {ing?.name} ({ing?.unit}) - Qty: {item.quantity}, Price: {item.unitPrice}, Expiry: {item.expiryDate || '-'}
                </Box>
              );
            })}
          </Box>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
            <Button onClick={handleBack}>Back</Button>
            <Button variant="contained" onClick={handleSubmit} disabled={submitting}>Submit</Button>
          </Box>
        </Box>
      )}
    </Paper>
  );
}
