import { collection, doc, getDocs, getDoc, setDoc, updateDoc, deleteDoc, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';
import { Customer } from '@/lib/definitions';

const customersCollection = collection(db, 'customers');

export async function getCustomers(): Promise<Customer[]> {
  const q = query(customersCollection, orderBy('purchaseDate', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Customer));
}

export async function getCustomerById(id: string): Promise<Customer | undefined> {
  const docRef = doc(db, 'customers', id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Customer;
  }
  return undefined;
}

export async function addCustomer(customer: Customer): Promise<Customer> {
  const { id, ...customerData } = customer;
  const docRef = doc(db, 'customers', id);
  await setDoc(docRef, customerData);
  return customer;
}

export async function updateCustomer(id: string, data: Partial<Omit<Customer, 'id'>>): Promise<Customer | null> {
    const docRef = doc(db, 'customers', id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        return null;
    }

    await updateDoc(docRef, data);
    
    const updatedDoc = await getDoc(docRef);
    return { id: updatedDoc.id, ...updatedDoc.data() } as Customer;
}

export async function deleteCustomer(id: string): Promise<boolean> {
  const docRef = doc(db, 'customers', id);
  await deleteDoc(docRef);
  // We can't easily verify deletion without another read, so we'll assume success if no error is thrown.
  return true; 
}
