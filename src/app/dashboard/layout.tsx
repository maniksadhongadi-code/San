import { PageHeader } from '@/components/page-header';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="Customer Dashboard" role="customer" />
      <main className="p-4 md:p-8">{children}</main>
    </div>
  );
}
