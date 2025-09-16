import { PageHeader } from '@/components/page-header';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="Admin Panel" role="admin" />
      <main className="p-4 md:p-8">{children}</main>
    </div>
  );
}
