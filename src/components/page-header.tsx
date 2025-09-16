import { logout } from '@/app/actions/logout';
import { Button } from '@/components/ui/button';
import { LogOut, Crown, User } from 'lucide-react';

export function PageHeader({ title, role }: { title: string; role: 'admin' | 'customer' }) {
  return (
    <header className="flex items-center justify-between p-4 border-b bg-card/50 sticky top-0 backdrop-blur-sm z-10">
      <div className="flex items-center gap-3">
        {role === 'admin' ? (
          <Crown className="text-primary h-7 w-7" />
        ) : (
          <User className="text-primary h-7 w-7" />
        )}
        <h1 className="text-2xl font-bold font-headline">{title}</h1>
      </div>
      <form action={logout}>
        <Button variant="outline" type="submit" className="shadow-sm">
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </form>
    </header>
  );
}
