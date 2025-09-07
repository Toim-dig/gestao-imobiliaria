import { useState, useMemo } from 'react';
import { mockClients, mockProperties, mockInstallments, mockAccounts, mockAlerts } from '../data/mockData';
import { FinancialSummary } from '../types';

export const useFinancialData = () => {
  const [clients] = useState(mockClients);
  const [properties] = useState(mockProperties);
  const [installments] = useState(mockInstallments);
  const [accounts] = useState(mockAccounts);
  const [alerts] = useState(mockAlerts);

  const financialSummary = useMemo((): FinancialSummary => {
    const totalRevenue = accounts
      .filter(account => account.type === 'receivable' && account.status === 'paid')
      .reduce((sum, account) => sum + account.amount, 0);

    const totalExpenses = accounts
      .filter(account => account.type === 'payable' && account.status === 'paid')
      .reduce((sum, account) => sum + account.amount, 0);

    const pendingReceivables = accounts
      .filter(account => account.type === 'receivable' && account.status !== 'paid')
      .reduce((sum, account) => sum + account.amount, 0);

    const pendingPayables = accounts
      .filter(account => account.type === 'payable' && account.status !== 'paid')
      .reduce((sum, account) => sum + account.amount, 0);

    const propertiesAvailable = properties.filter(p => p.status === 'available').length;
    const propertiesSold = properties.filter(p => p.status === 'sold').length;
    const propertiesRented = properties.filter(p => p.status === 'rented').length;

    return {
      totalRevenue,
      totalExpenses,
      netProfit: totalRevenue - totalExpenses,
      pendingReceivables,
      pendingPayables,
      propertiesAvailable,
      propertiesSold,
      propertiesRented
    };
  }, [accounts, properties]);

  return {
    clients,
    properties,
    installments,
    accounts,
    alerts,
    financialSummary
  };
};