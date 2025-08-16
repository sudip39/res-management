// Reporting & Analytics module
// Handles stock, sales, wastage, and financial reports

import { Report } from '../../types';

let reports: Report[] = [];

export function upsertReport(report: Report) {
  const idx = reports.findIndex(r => r.id === report.id);
  if (idx > -1) {
    reports[idx] = report;
  } else {
    reports.push(report);
  }
}

export function getReports(): Report[] {
  return reports;
}
