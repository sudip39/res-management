// CRM, Offers & Loyalty module
// Handles customer records, loyalty, offers, and feedback

import { Customer } from '../../types';

let customers: Customer[] = [];

export function upsertCustomer(customer: Customer) {
  const idx = customers.findIndex(c => c.id === customer.id);
  if (idx > -1) {
    customers[idx] = customer;
  } else {
    customers.push(customer);
  }
}

export function getCustomers(): Customer[] {
  return customers;
}
