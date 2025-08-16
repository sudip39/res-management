// Reports Page - MUI styled dummy reports list
'use client';
import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, CircularProgress } from '@mui/material';

type Report = {
  id: string;
  type: string;
  generatedAt: string;
  data: any;
};

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/reports')
      .then(res => res.json())
      .then(data => {
        setReports(data.reports || []);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: 32 }}>
      <Typography variant="h4" gutterBottom>Reports & Analytics</Typography>
      {loading ? (
        <CircularProgress />
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Data</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reports.map(rpt => (
                <TableRow key={rpt.id}>
                  <TableCell>{rpt.id}</TableCell>
                  <TableCell>{rpt.type}</TableCell>
                  <TableCell>{rpt.generatedAt}</TableCell>
                  <TableCell>{JSON.stringify(rpt.data)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
}
