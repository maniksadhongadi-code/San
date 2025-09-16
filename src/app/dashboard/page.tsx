import { getSession } from '@/lib/session';
import { getCustomerById } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { notFound } from 'next/navigation';
import { DashboardClient } from './dashboard-client';

export default async function DashboardPage() {
  const session = await getSession();
  if (!session || session.role !== 'customer') {
    notFound();
  }

  const customer = await getCustomerById(session.userId);

  if (!customer) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Error</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Could not find your customer details. Please contact support.</p>
        </CardContent>
      </Card>
    );
  }

  return <DashboardClient customer={customer} />;
}
