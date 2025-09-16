import { Customer } from '@/lib/definitions';

// This is a mock database. In a real application, you would use a proper database.
let customers: Customer[] = [
  {
    id: '12345',
    name: 'Aarav Sharma',
    service: 'Premium Cloud Hosting',
    purchaseDate: new Date('2023-10-01').toISOString().split('T')[0],
    expiryDate: new Date('2024-10-01').toISOString().split('T')[0],
    mobile: '987-654-3210',
    password: 'password123',
  },
  {
    id: '67890',
    name: 'Priya Patel',
    service: 'Basic Website Plan',
    purchaseDate: new Date('2024-01-15').toISOString().split('T')[0],
    expiryDate: new Date('2025-01-15').toISOString().split('T')[0],
    mobile: '876-543-2109',
    password: 'password456',
  },
];

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getCustomers(): Promise<Customer[]> {
  await delay(200);
  return JSON.parse(JSON.stringify(customers));
}

export async function getCustomerById(id: string): Promise<Customer | undefined> {
  await delay(100);
  const customer = customers.find(c => c.id === id);
  return customer ? JSON.parse(JSON.stringify(customer)) : undefined;
}

export async function addCustomer(customer: Omit<Customer, 'id'> & { id: string }): Promise<Customer> {
  await delay(300);
  const newCustomer: Customer = { ...customer };
  customers.unshift(newCustomer);
  return JSON.parse(JSON.stringify(newCustomer));
}

export async function updateCustomer(id: string, data: Partial<Customer>): Promise<Customer | null> {
  await delay(300);
  const customerIndex = customers.findIndex(c => c.id === id);
  if (customerIndex === -1) return null;
  
  customers[customerIndex] = { ...customers[customerIndex], ...data };
  return JSON.parse(JSON.stringify(customers[customerIndex]));
}

export async function deleteCustomer(id: string): Promise<boolean> {
  await delay(300);
  const initialLength = customers.length;
  customers = customers.filter(c => c.id !== id);
  return customers.length < initialLength;
}
