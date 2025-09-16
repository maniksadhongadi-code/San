'use server';

import { z } from 'zod';
import { addCustomer, deleteCustomer, getCustomerById, updateCustomer } from '@/lib/data';
import { revalidatePath } from 'next/cache';
import { Customer } from '@/lib/definitions';

const CustomerSchema = z.object({
  id: z.string().min(1, "Order ID is required."),
  name: z.string().min(2, "Name is required."),
  email: z.string().email("Invalid email address.").optional().or(z.literal('')),
  service: z.string().min(1, "Service details are required."),
  purchaseDate: z.string().min(1, "Purchase date is required."),
  expiryDate: z.string().min(1, "Expiry date is required."),
  mobile: z.string().min(10, "A valid mobile number is required."),
  password: z.string().optional(),
});

export type FormState = {
  message: string;
  errors?: Record<keyof Omit<Customer, 'id'>, string[] | undefined>
  success: boolean;
};

export async function createOrUpdateCustomer(prevState: FormState, formData: FormData): Promise<FormState> {
  const isUpdate = formData.get('isUpdate') === 'true';
  const rawData = Object.fromEntries(formData.entries());

  const validatedFields = CustomerSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      message: 'Failed to save customer. Please check the errors below.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  // Check if Order ID already exists for new customers
  if (!isUpdate) {
    const existingCustomer = await getCustomerById(validatedFields.data.id);
    if (existingCustomer) {
      return {
        message: 'This Order ID is already in use. Please choose another one.',
        errors: { id: ["Order ID already exists."] } as any,
        success: false,
      };
    }
  }
  
  try {
    const { id, password, ...customerData } = validatedFields.data;
    const dataWithEmail = { ...customerData, email: customerData.email || '' };


    if (isUpdate) {
      const dataToUpdate: Partial<Omit<Customer, 'id'>> = dataWithEmail;
      
      if (password && password.length > 0) {
        dataToUpdate.password = password;
      }

      await updateCustomer(id, dataToUpdate);

    } else {
      // For new customers, a password is required.
      if (!password || password.length === 0) {
        return {
            message: 'A password is required for new customers.',
            errors: { password: ["Password is required."] } as any,
            success: false,
        };
      }
      await addCustomer({ id, password, ...dataWithEmail });
    }
  } catch (error) {
    return { message: 'Database Error: Failed to save customer.', success: false };
  }

  revalidatePath('/admin');
  return { message: `Customer successfully ${isUpdate ? 'updated' : 'created'}.`, success: true };
}

export async function deleteCustomerAction(id: string) {
  try {
    await deleteCustomer(id);
    revalidatePath('/admin');
    return { message: 'Customer deleted.', success: true };
  } catch (error) {
    return { message: 'Database Error: Failed to delete customer.', success: false };
  }
}
