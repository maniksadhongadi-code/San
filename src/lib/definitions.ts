export type Customer = {
  id: string; // This will be the Order ID for login
  name: string;
  email: string;
  service: string;
  purchaseDate: string;
  expiryDate: string;
  mobile: string;
  password?: string;
};
