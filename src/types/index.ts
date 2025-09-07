export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  address: string;
  registrationDate: string;
  totalPurchases: number;
  totalSales: number;
  properties: Property[];
  installments: Installment[];
}

export interface Property {
  id: string;
  title: string;
  address: string;
  type: 'apartment' | 'house' | 'commercial' | 'land';
  status: 'available' | 'sold' | 'rented' | 'reserved';
  price: number;
  area: number;
  bedrooms?: number;
  bathrooms?: number;
  description: string;
  clientId?: string;
  images: string[];
  createdAt: string;
  soldAt?: string;
  rentedAt?: string;
}

export interface Installment {
  id: string;
  clientId: string;
  propertyId: string;
  installmentNumber: number;
  totalInstallments: number;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'paid' | 'pending' | 'overdue';
  paymentMethod?: string;
}

export interface Account {
  id: string;
  type: 'payable' | 'receivable';
  description: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'paid' | 'pending' | 'overdue';
  category: string;
  supplier?: string;
  clientId?: string;
  propertyId?: string;
}

export interface FinancialSummary {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  pendingReceivables: number;
  pendingPayables: number;
  propertiesAvailable: number;
  propertiesSold: number;
  propertiesRented: number;
}

export interface Alert {
  id: string;
  type: 'payment' | 'installment' | 'contract' | 'maintenance';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  date: string;
  resolved: boolean;
}