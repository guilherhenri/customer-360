import { UnifiedCustomer } from './customer.js';

export interface BrandDataAdapter {
  brandName: string;
  
  fetchCustomerData(identifier: { email: string }): Promise<any | null>;
  
  transformToUnified(rawData: any): Partial<UnifiedCustomer>;
}