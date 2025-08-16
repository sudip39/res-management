// Settings Page - MUI styled settings form (dummy)
'use client';
import React, { useState } from 'react';
import { Typography, Paper, Box, TextField, Button, Switch, FormControlLabel } from '@mui/material';

export default function SettingsPage() {
  const [shopName, setShopName] = useState('Sweet Shop');
  const [gstEnabled, setGstEnabled] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Save logic here (dummy)
    alert('Settings saved!');
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>Settings</Typography>
      <Paper sx={{ p: 4, maxWidth: 500 }}>
        <form onSubmit={handleSave}>
          <TextField
            label="Shop Name"
            value={shopName}
            onChange={e => setShopName(e.target.value)}
            fullWidth
            margin="normal"
          />
          <FormControlLabel
            control={<Switch checked={gstEnabled} onChange={e => setGstEnabled(e.target.checked)} />}
            label="Enable GST"
          />
          <FormControlLabel
            control={<Switch checked={notifications} onChange={e => setNotifications(e.target.checked)} />}
            label="Enable Notifications"
          />
          <Box sx={{ mt: 3 }}>
            <Button type="submit" variant="contained" color="primary">Save Settings</Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}
