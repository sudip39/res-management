// Suppliers Page - MUI styled dummy suppliers and purchase orders
'use client';
import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, CircularProgress } from '@mui/material';

type Supplier = {
  id: string;
  name: string;
  contact: string;
  address?: string;
};

type PurchaseOrder = {
  id: string;
  supplierId: string;
  items: { ingredientId: string; quantity: number; price: number }[];
  status: string;
  createdAt: string;
};

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/suppliers')
      .then(res => res.json())
      .then(data => {
        setSuppliers(data.suppliers || []);
        setPurchaseOrders(data.purchaseOrders || []);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: 32 }}>
      <Typography variant="h4" gutterBottom>Suppliers</Typography>
      {loading ? (
        <CircularProgress />
      ) : (
        <>
          <Typography variant="h6" gutterBottom>Supplier List</Typography>
          <TableContainer component={Paper} style={{ marginBottom: 32 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Contact</TableCell>
                  <TableCell>Address</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {suppliers.map(sup => (
                  <TableRow key={sup.id}>
                    <TableCell>{sup.name}</TableCell>
                    <TableCell>{sup.contact}</TableCell>
                    <TableCell>{sup.address || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Typography variant="h6" gutterBottom>Purchase Orders</Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Supplier</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {purchaseOrders.map(po => (
                  <TableRow key={po.id}>
                    <TableCell>{po.id}</TableCell>
                    <TableCell>{po.supplierId}</TableCell>
                    <TableCell>{po.status}</TableCell>
                    <TableCell>{po.createdAt}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </div>
  );
}
