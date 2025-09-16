'use client';

import { useEffect, useActionState, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { createOrUpdateCustomer } from '@/app/actions/customers';
import { Customer } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription } from '@/components/ui/alert';

const CustomerSchema = z.object({
  id: z.string().min(1, "Order ID is required."),
  name: z.string().min(2, "Name is required."),
  email: z.string().email("Invalid email address.").optional().or(z.literal('')),
  service: z.string().min(1, "Service details are required."),
  purchaseDate: z.string().min(1, "Purchase date is required."),
  expiryDate: z.string().min(1, "Expiry date is required."),
  mobile: z.string().min(10, "A valid 10-digit mobile number is required.").max(15),
  password: z.string().optional(),
});

type CustomerFormData = z.infer<typeof CustomerSchema>;

const initialState = { message: '', success: false };

function SubmitButton({ isUpdate }: { isUpdate: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {isUpdate ? 'Update Customer' : 'Create Customer'}
    </Button>
  );
}

export function CustomerForm({ customer, setOpen }: { customer: Customer | null; setOpen: (open: boolean) => void }) {
  const [state, formAction] = useActionState(createOrUpdateCustomer, initialState);
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerFormData>({
    resolver: zodResolver(CustomerSchema),
    defaultValues: {
      id: customer?.id || '',
      name: customer?.name || '',
      email: customer?.email || '',
      service: customer?.service || '',
      purchaseDate: customer?.purchaseDate || '',
      expiryDate: customer?.expiryDate || '',
      mobile: customer?.mobile || '',
      password: '', // Always start empty for security
    },
  });

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Success',
        description: state.message,
      });
      setOpen(false);
    }
  }, [state, toast, setOpen]);
  
  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="isUpdate" value={String(!!customer)} />
      {customer && <input type="hidden" name="originalId" value={customer.id} />}
      
      <div>
        <Label htmlFor="id">Order ID</Label>
        <Input id="id" {...register('id')} />
        {errors.id && <p className="text-sm text-destructive mt-1">{errors.id.message}</p>}
        {state.errors?.id && <p className="text-sm text-destructive mt-1">{state.errors.id[0]}</p>}
      </div>

      <div>
        <Label htmlFor="name">Customer Name</Label>
        <Input id="name" {...register('name')} />
        {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
      </div>

       <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" {...register('email')} placeholder="customer@example.com" />
        {errors.email && <p className="text-sm text-destructive mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <Label htmlFor="service">Service Bought</Label>
        <Textarea id="service" {...register('service')} />
        {errors.service && <p className="text-sm text-destructive mt-1">{errors.service.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="purchaseDate">Purchase Date</Label>
          <Input type="date" id="purchaseDate" {...register('purchaseDate')} />
          {errors.purchaseDate && <p className="text-sm text-destructive mt-1">{errors.purchaseDate.message}</p>}
        </div>
        <div>
          <Label htmlFor="expiryDate">Expiry Date</Label>
          <Input type="date" id="expiryDate" {...register('expiryDate')} />
          {errors.expiryDate && <p className="text-sm text-destructive mt-1">{errors.expiryDate.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="mobile">Mobile Number</Label>
        <Input id="mobile" {...register('mobile')} />
        {errors.mobile && <p className="text-sm text-destructive mt-1">{errors.mobile.message}</p>}
      </div>

      <div>
        <Label htmlFor="password">{customer ? 'Set/Update Password' : 'Set Password'}</Label>
        <div className="relative">
          <Input type={showPassword ? "text" : "password"} id="password" {...register('password')} placeholder={customer ? "Leave blank to keep unchanged" : "Set initial password"} className="pr-10" />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            <span className="sr-only">{showPassword ? 'Hide password' : 'Show password'}</span>
          </button>
        </div>
        {errors.password && <p className="text-sm text-destructive mt-1">{errors.password.message}</p>}
        {state.errors?.password && <p className="text-sm text-destructive mt-1">{state.errors.password[0]}</p>}
      </div>
      
      {!state.success && state.message && (
        <Alert variant="destructive">
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}

      <SubmitButton isUpdate={!!customer} />
    </form>
  );
}
