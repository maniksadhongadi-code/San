import { getCustomers } from '@/lib/data';
import { CustomerAdminClient } from './customer-admin-client';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default async function AdminPage() {
  const customers = await getCustomers();

  return (
    <div className="space-y-6">
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <CustomerAdminClient customers={customers} />
      </Suspense>
    </div>
  );
}
