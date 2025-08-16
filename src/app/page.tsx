// Dashboard Page - MUI styled widgets (dummy data)
'use client';
import React from 'react';
import { Box, Grid, Paper, Typography, LinearProgress, Chip } from '@mui/material';

const summary = {
  invoices: { reviewed: 286, pending: 100, rejected: 33 },
  totalPayable: 63202.22,
  tax: 12300.22,
  totalItems: 150,
  totalSales: 120,
};

export default function DashboardPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle1">Summary of Invoices Uploaded</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
              <LinearProgress variant="determinate" value={70} sx={{ flex: 1, height: 12, borderRadius: 6, bgcolor: '#f5f5f5', mr: 2 }} color="success" />
              <Chip label={summary.invoices.reviewed} sx={{ bgcolor: '#b2f2bb', color: '#222', mr: 1 }} />
              <Chip label={summary.invoices.pending} sx={{ bgcolor: '#ffe066', color: '#222', mr: 1 }} />
              <Chip label={summary.invoices.rejected} sx={{ bgcolor: '#ffa8a8', color: '#222' }} />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
              <Typography variant="caption" color="success.main">Reviewed</Typography>
              <Typography variant="caption" color="warning.main">Pending</Typography>
              <Typography variant="caption" color="error.main">Rejected</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6} lg={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle1">Total Payable</Typography>
            <Typography variant="h5" sx={{ mt: 1, fontWeight: 700 }}>₹ {summary.totalPayable.toLocaleString()}</Typography>
            <Typography variant="caption" color="text.secondary">Tax Amt.: ₹{summary.tax.toLocaleString()}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6} lg={2}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle1">Total Items</Typography>
            <Typography variant="h5" sx={{ mt: 1, fontWeight: 700 }}>{summary.totalItems}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6} lg={2}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle1">Total Sales</Typography>
            <Typography variant="h5" sx={{ mt: 1, fontWeight: 700 }}>{summary.totalSales}</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
