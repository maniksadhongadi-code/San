'use server';

import { redirect } from 'next/navigation';
import { getCustomerById } from '@/lib/data';
import { createSession } from '@/lib/session';

export async function login(prevState: { message: string | null }, formData: FormData) {
  const orderId = formData.get('orderId') as string;
  const password = formData.get('password') as string;

  if (!orderId || !password) {
    return { message: 'Order ID and password are required.', success: false };
  }

  // Admin Login
  if (orderId === '1' && password === '70') {
    await createSession({ userId: 'admin', role: 'admin' });
    redirect('/admin');
  }

  // Customer Login
  const customer = await getCustomerById(orderId);
  if (customer && customer.password === password) {
    await createSession({ userId: customer.id, role: 'customer' });
    redirect('/dashboard');
  }

  return { message: 'Invalid Order ID or password.', success: false };
}
