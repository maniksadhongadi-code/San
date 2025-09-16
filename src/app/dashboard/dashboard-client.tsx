'use client';

import { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Customer } from '@/lib/definitions';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { User, Package, Calendar, Smartphone, Hash, Mail, Download } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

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

export function DashboardClient({ customer }: { customer: Customer }) {
  const { name, id, email, service, purchaseDate, expiryDate, mobile } = customer;
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = () => {
    const input = cardRef.current;
    if (!input) return;

    // Temporarily remove the footer from the DOM before capturing
    const footer = input.querySelector('[data-id="card-footer"]');
    if (footer) {
      footer.style.display = 'none';
    }

    html2canvas(input, {
      scale: 2, // Higher scale for better quality
      useCORS: true,
      backgroundColor: null,
    }).then((canvas) => {
      // Restore the footer after capturing
      if (footer) {
        footer.style.display = 'flex';
      }

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height],
      });
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`Sanatani_Orders_${name.replace(/\s/g, '_')}_Details.pdf`);
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-lg" ref={cardRef}>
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
        <CardFooter className="justify-end" data-id="card-footer">
          <Button onClick={handleDownloadPdf}>
            <Download className="mr-2 h-4 w-4" />
            Download Details
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
