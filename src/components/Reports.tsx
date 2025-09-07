import React, { useState } from 'react';
import { FileText, Download, Filter, Users, Building2, CreditCard } from 'lucide-react';
import { useFinancialData } from '../hooks/useFinancialData';

const Reports: React.FC = () => {
  const { clients, properties, accounts, installments } = useFinancialData();
  const [activeReport, setActiveReport] = useState('clients');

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
      overdue: 'bg-red-100 text-red-800',
      available: 'bg-green-100 text-green-800',
      sold: 'bg-blue-100 text-blue-800',
      rented: 'bg-purple-100 text-purple-800'
    };
    const labels = {
      paid: 'Pago',
      pending: 'Pendente',
      overdue: 'Atrasado',
      available: 'Disponível',
      sold: 'Vendido',
      rented: 'Alugado'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const reportTypes = [
    { id: 'clients', icon: Users, label: 'Relatório de Clientes' },
    { id: 'properties', icon: Building2, label: 'Relatório de Imóveis' },
    { id: 'accounts', icon: CreditCard, label: 'Contas a Pagar' }
  ];

  const getClientBalance = (clientId: string) => {
    const clientInstallments = installments.filter(i => i.clientId === clientId);
    const paidAmount = clientInstallments
      .filter(i => i.status === 'paid')
      .reduce((sum, i) => sum + i.amount, 0);
    
    const pendingAmount = clientInstallments
      .filter(i => i.status !== 'paid')
      .reduce((sum, i) => sum + i.amount, 0);

    return { paidAmount, pendingAmount };
  };

  const renderClientsReport = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Resumo de Clientes</h3>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Download size={16} />
            <span>Exportar PDF</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-600">Total de Clientes</p>
            <p className="text-2xl font-bold text-blue-800">{clients.length}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-green-600">Clientes Ativos</p>
            <p className="text-2xl font-bold text-green-800">
              {clients.filter(c => c.totalPurchases > 0).length}
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-purple-600">Total Compras</p>
            <p className="text-2xl font-bold text-purple-800">
              {clients.reduce((sum, c) => sum + c.totalPurchases, 0)}
            </p>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg">
            <p className="text-sm text-orange-600">Total Vendas</p>
            <p className="text-2xl font-bold text-orange-800">
              {clients.reduce((sum, c) => sum + c.totalSales, 0)}
            </p>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contato</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Imóveis</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor Pago</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Saldo Devedor</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {clients.map((client) => {
                const balance = getClientBalance(client.id);
                return (
                  <tr key={client.id}>
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-medium text-gray-900">{client.name}</div>
                        <div className="text-sm text-gray-500">{client.cpf}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <div>{client.email}</div>
                      <div>{client.phone}</div>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div>Compras: {client.totalPurchases}</div>
                      <div>Vendas: {client.totalSales}</div>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-green-600">
                      {formatCurrency(balance.paidAmount)}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-red-600">
                      {formatCurrency(balance.pendingAmount)}
                    </td>
                    <td className="px-4 py-3">
                      {balance.pendingAmount > 0 ? (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                          Devedor
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                          Em dia
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPropertiesReport = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Relatório de Imóveis</h3>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Download size={16} />
            <span>Exportar PDF</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-green-600">Disponíveis</p>
            <p className="text-2xl font-bold text-green-800">
              {properties.filter(p => p.status === 'available').length}
            </p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-600">Vendidos</p>
            <p className="text-2xl font-bold text-blue-800">
              {properties.filter(p => p.status === 'sold').length}
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-purple-600">Alugados</p>
            <p className="text-2xl font-bold text-purple-800">
              {properties.filter(p => p.status === 'rented').length}
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm text-yellow-600">Valor Total</p>
            <p className="text-2xl font-bold text-yellow-800">
              {formatCurrency(properties.reduce((sum, p) => sum + p.price, 0))}
            </p>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Imóvel</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Área</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {properties.map((property) => {
                const client = clients.find(c => c.id === property.clientId);
                return (
                  <tr key={property.id}>
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-medium text-gray-900">{property.title}</div>
                        <div className="text-sm text-gray-500">{property.address}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm capitalize">{property.type}</td>
                    <td className="px-4 py-3 text-sm font-medium text-blue-600">
                      {formatCurrency(property.price)}
                    </td>
                    <td className="px-4 py-3 text-sm">{property.area}m²</td>
                    <td className="px-4 py-3">
                      {getStatusBadge(property.status)}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {client?.name || 'Não atribuído'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {new Date(property.createdAt).toLocaleDateString('pt-BR')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAccountsReport = () => {
    const payableAccounts = accounts.filter(a => a.type === 'payable');
    const totalPayable = payableAccounts.reduce((sum, a) => sum + a.amount, 0);
    const pendingPayable = payableAccounts.filter(a => a.status !== 'paid').reduce((sum, a) => sum + a.amount, 0);
    const overduePayable = payableAccounts.filter(a => a.status === 'overdue').reduce((sum, a) => sum + a.amount, 0);

    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Relatório de Contas a Pagar</h3>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
              <Download size={16} />
              <span>Exportar PDF</span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-red-50 p-4 rounded-lg">
              <p className="text-sm text-red-600">Total a Pagar</p>
              <p className="text-2xl font-bold text-red-800">
                {formatCurrency(totalPayable)}
              </p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <p className="text-sm text-yellow-600">Pendente</p>
              <p className="text-2xl font-bold text-yellow-800">
                {formatCurrency(pendingPayable)}
              </p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <p className="text-sm text-red-600">Em Atraso</p>
              <p className="text-2xl font-bold text-red-800">
                {formatCurrency(overduePayable)}
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-600">Pagas</p>
              <p className="text-2xl font-bold text-green-800">
                {payableAccounts.filter(a => a.status === 'paid').length}
              </p>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Descrição</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Categoria</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fornecedor</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vencimento</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {payableAccounts.map((account) => (
                  <tr key={account.id}>
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{account.description}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                        {account.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {account.supplier || 'Não informado'}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-red-600">
                      {formatCurrency(account.amount)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {new Date(account.dueDate).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="px-4 py-3">
                      {getStatusBadge(account.status)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeReport) {
      case 'clients':
        return renderClientsReport();
      case 'properties':
        return renderPropertiesReport();
      case 'accounts':
        return renderAccountsReport();
      default:
        return renderClientsReport();
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Relatórios</h1>
        <p className="text-gray-600">Relatórios detalhados para análise e controle</p>
      </div>

      {/* Navegação dos Relatórios */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="flex border-b">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            return (
              <button
                key={report.id}
                onClick={() => setActiveReport(report.id)}
                className={`flex items-center space-x-2 px-6 py-4 border-b-2 transition-colors ${
                  activeReport === report.id
                    ? 'border-blue-500 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{report.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Conteúdo do Relatório */}
      {renderContent()}
    </div>
  );
};

export default Reports;