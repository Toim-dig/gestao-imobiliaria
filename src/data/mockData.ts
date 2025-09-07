import { Client, Property, Installment, Account, Alert } from '../types';

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao.silva@email.com',
    phone: '(11) 99999-1234',
    cpf: '123.456.789-00',
    address: 'Rua das Flores, 123, São Paulo, SP',
    registrationDate: '2023-01-15',
    totalPurchases: 2,
    totalSales: 0,
    properties: [],
    installments: []
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria.santos@email.com',
    phone: '(11) 99999-5678',
    cpf: '987.654.321-00',
    address: 'Av. Paulista, 456, São Paulo, SP',
    registrationDate: '2023-03-20',
    totalPurchases: 1,
    totalSales: 1,
    properties: [],
    installments: []
  },
  {
    id: '3',
    name: 'Carlos Oliveira',
    email: 'carlos.oliveira@email.com',
    phone: '(11) 99999-9999',
    cpf: '456.789.123-00',
    address: 'Rua Augusta, 789, São Paulo, SP',
    registrationDate: '2022-11-10',
    totalPurchases: 3,
    totalSales: 0,
    properties: [],
    installments: []
  }
];

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Apartamento Alto Padrão - Jardins',
    address: 'Rua dos Jardins, 100, São Paulo, SP',
    type: 'apartment',
    status: 'sold',
    price: 850000,
    area: 120,
    bedrooms: 3,
    bathrooms: 2,
    description: 'Apartamento de alto padrão com vista privilegiada',
    clientId: '1',
    images: ['https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800'],
    createdAt: '2023-01-10',
    soldAt: '2023-02-15'
  },
  {
    id: '2',
    title: 'Casa Térrea - Vila Madalena',
    address: 'Rua Harmonia, 250, São Paulo, SP',
    type: 'house',
    status: 'available',
    price: 1200000,
    area: 200,
    bedrooms: 4,
    bathrooms: 3,
    description: 'Casa térrea com jardim e piscina',
    images: ['https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800'],
    createdAt: '2023-06-01'
  },
  {
    id: '3',
    title: 'Cobertura Duplex - Moema',
    address: 'Av. Ibirapuera, 500, São Paulo, SP',
    type: 'apartment',
    status: 'rented',
    price: 2500000,
    area: 300,
    bedrooms: 5,
    bathrooms: 4,
    description: 'Cobertura duplex com terraço gourmet',
    clientId: '2',
    images: ['https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'],
    createdAt: '2023-04-15',
    rentedAt: '2023-05-20'
  }
];

export const mockInstallments: Installment[] = [
  {
    id: '1',
    clientId: '1',
    propertyId: '1',
    installmentNumber: 1,
    totalInstallments: 120,
    amount: 8500,
    dueDate: '2024-02-15',
    paidDate: '2024-02-14',
    status: 'paid',
    paymentMethod: 'Transferência Bancária'
  },
  {
    id: '2',
    clientId: '1',
    propertyId: '1',
    installmentNumber: 2,
    totalInstallments: 120,
    amount: 8500,
    dueDate: '2024-03-15',
    status: 'pending'
  },
  {
    id: '3',
    clientId: '2',
    propertyId: '3',
    installmentNumber: 1,
    totalInstallments: 60,
    amount: 15000,
    dueDate: '2024-03-01',
    status: 'overdue'
  }
];

export const mockAccounts: Account[] = [
  {
    id: '1',
    type: 'receivable',
    description: 'Comissão de venda - Apt. Jardins',
    amount: 25500,
    dueDate: '2024-02-20',
    paidDate: '2024-02-19',
    status: 'paid',
    category: 'Comissões',
    clientId: '1',
    propertyId: '1'
  },
  {
    id: '2',
    type: 'payable',
    description: 'Manutenção predial - Moema',
    amount: 3500,
    dueDate: '2024-03-10',
    status: 'pending',
    category: 'Manutenção',
    supplier: 'Construtora ABC Ltda',
    propertyId: '3'
  },
  {
    id: '3',
    type: 'receivable',
    description: 'Aluguel - Cobertura Moema',
    amount: 12000,
    dueDate: '2024-03-05',
    status: 'overdue',
    category: 'Aluguéis',
    clientId: '2',
    propertyId: '3'
  },
  {
    id: '4',
    type: 'payable',
    description: 'IPTU - Propriedades',
    amount: 8900,
    dueDate: '2024-03-31',
    status: 'pending',
    category: 'Impostos',
    supplier: 'Prefeitura Municipal'
  }
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'payment',
    severity: 'high',
    title: 'Pagamento em Atraso',
    description: 'Aluguel da Cobertura Moema está 5 dias em atraso',
    date: '2024-03-10',
    resolved: false
  },
  {
    id: '2',
    type: 'installment',
    severity: 'medium',
    title: 'Parcela Próxima do Vencimento',
    description: 'Parcela de João Silva vence em 3 dias',
    date: '2024-03-12',
    resolved: false
  },
  {
    id: '3',
    type: 'maintenance',
    severity: 'critical',
    title: 'Manutenção Urgente',
    description: 'Vazamento reportado na Cobertura Moema',
    date: '2024-03-14',
    resolved: false
  }
];