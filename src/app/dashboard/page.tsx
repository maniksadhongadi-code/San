import { getSession } from '@/lib/session';
import { getCustomerById } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { notFound } from 'next/navigation';
import { User, Package, Calendar, Smartphone, Hash, Mail } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

function InfoCard({ icon: Icon, title, value }: { icon: React.ElementType; title: string; value: string | undefined }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-4">
      <Icon className="h-6 w-6 text-primary mt-1" />
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="font-semibold text-lg">{value}</p>
      </div>
    </div>
  );
}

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

  const { name, id, email, service, purchaseDate, expiryDate, mobile } = customer;

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl font-headline">Welcome, {name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <InfoCard icon={User} title="Customer Name" value={name} />
            <InfoCard icon={Hash} title="Order ID" value={id} />
          </div>
          <Separator />
          <div className="space-y-6">
            <h3 className="text-xl font-semibold font-headline">Service Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InfoCard icon={Package} title="Service" value={service} />
              <InfoCard icon={Mail} title="Registered Email" value={email} />
              <InfoCard icon={Smartphone} title="Mobile Number" value={mobile} />
              <InfoCard icon={Calendar} title="Purchase Date" value={new Date(purchaseDate).toLocaleDateString()} />
              <InfoCard icon={Calendar} title="Expiry Date" value={new Date(expiryDate).toLocaleDateString()} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
