import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Building2,
  Users,
  AlertTriangle,
  Calendar,
  CreditCard
} from 'lucide-react';
import { useFinancialData } from '../hooks/useFinancialData';

const Dashboard: React.FC = () => {
  const { financialSummary, alerts, installments, accounts } = useFinancialData();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      paid: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      overdue: 'bg-red-100 text-red-800'
    };
    const labels = {
      paid: 'Pago',
      pending: 'Pendente',
      overdue: 'Atrasado'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const recentInstallments = installments.slice(0, 5);
  const recentAccounts = accounts.slice(0, 5);
  const unreadAlerts = alerts.filter(alert => !alert.resolved).slice(0, 3);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Financeiro</h1>
        <p className="text-gray-600">Visão geral das operações da imobiliária</p>
      </div>

      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Receita Total</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(financialSummary.totalRevenue)}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <TrendingUp className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Despesas</p>
              <p className="text-2xl font-bold text-red-600">
                {formatCurrency(financialSummary.totalExpenses)}
              </p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <TrendingDown className="text-red-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Lucro Líquido</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatCurrency(financialSummary.netProfit)}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <DollarSign className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Imóveis Disponíveis</p>
              <p className="text-2xl font-bold text-purple-600">
                {financialSummary.propertiesAvailable}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <Building2 className="text-purple-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* A Receber vs A Pagar */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Contas Pendentes</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">A Receber</span>
              <span className="text-green-600 font-semibold">
                {formatCurrency(financialSummary.pendingReceivables)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">A Pagar</span>
              <span className="text-red-600 font-semibold">
                {formatCurrency(financialSummary.pendingPayables)}
              </span>
            </div>
            <div className="border-t pt-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Saldo Projetado</span>
                <span className={`font-semibold ${
                  financialSummary.pendingReceivables - financialSummary.pendingPayables > 0 
                    ? 'text-green-600' 
                    : 'text-red-600'
                }`}>
                  {formatCurrency(financialSummary.pendingReceivables - financialSummary.pendingPayables)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Imóveis por Status */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Status dos Imóveis</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Disponíveis</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                {financialSummary.propertiesAvailable}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Vendidos</span>
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
                {financialSummary.propertiesSold}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Alugados</span>
              <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm">
                {financialSummary.propertiesRented}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alertas */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <AlertTriangle className="text-red-500 mr-2" size={20} />
            <h3 className="text-lg font-semibold">Alertas</h3>
          </div>
          <div className="space-y-3">
            {unreadAlerts.map((alert) => (
              <div key={alert.id} className="border-l-4 border-red-500 pl-3 py-2">
                <p className="font-medium text-sm text-gray-800">{alert.title}</p>
                <p className="text-xs text-gray-600">{alert.description}</p>
              </div>
            ))}
            {unreadAlerts.length === 0 && (
              <p className="text-gray-500 text-sm">Nenhum alerta pendente</p>
            )}
          </div>
        </div>

        {/* Próximas Parcelas */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <Calendar className="text-blue-500 mr-2" size={20} />
            <h3 className="text-lg font-semibold">Próximas Parcelas</h3>
          </div>
          <div className="space-y-3">
            {recentInstallments.map((installment) => (
              <div key={installment.id} className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">Parcela {installment.installmentNumber}</p>
                  <p className="text-xs text-gray-500">{installment.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{formatCurrency(installment.amount)}</p>
                  {getStatusBadge(installment.status)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contas Recentes */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <CreditCard className="text-green-500 mr-2" size={20} />
            <h3 className="text-lg font-semibold">Contas Recentes</h3>
          </div>
          <div className="space-y-3">
            {recentAccounts.map((account) => (
              <div key={account.id} className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">{account.description}</p>
                  <p className="text-xs text-gray-500">{account.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${
                    account.type === 'receivable' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {account.type === 'receivable' ? '+' : '-'}{formatCurrency(account.amount)}
                  </p>
                  {getStatusBadge(account.status)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;