import React, { useState } from 'react';
import { Search, Plus, Eye, Phone, Mail, User } from 'lucide-react';
import { useFinancialData } from '../hooks/useFinancialData';
import { Client } from '../types';

const Clients: React.FC = () => {
  const { clients, installments } = useFinancialData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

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

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.cpf.includes(searchTerm)
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestão de Clientes</h1>
          <p className="text-gray-600">Controle completo dos clientes e histórico</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus size={20} />
          <span>Novo Cliente</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="p-6 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar por nome, email ou CPF..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contato</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Imóveis</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pagamentos</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Saldo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredClients.map((client) => {
                const balance = getClientBalance(client.id);
                return (
                  <tr key={client.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="bg-blue-100 rounded-full p-2 mr-3">
                          <User className="text-blue-600" size={16} />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{client.name}</div>
                          <div className="text-sm text-gray-500">{client.cpf}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center text-sm text-gray-600">
                          <Mail size={14} className="mr-1" />
                          {client.email}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Phone size={14} className="mr-1" />
                          {client.phone}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="text-sm text-gray-900">Compras: {client.totalPurchases}</div>
                        <div className="text-sm text-gray-500">Vendas: {client.totalSales}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="text-sm text-green-600">Pago: {formatCurrency(balance.paidAmount)}</div>
                        <div className="text-sm text-red-600">Pendente: {formatCurrency(balance.pendingAmount)}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`text-sm font-medium ${
                        balance.pendingAmount > 0 ? 'text-red-600' : 'text-green-600'
                      }`}>
                        {formatCurrency(balance.pendingAmount)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedClient(client)}
                        className="text-blue-600 hover:text-blue-900 flex items-center space-x-1 text-sm transition-colors"
                      >
                        <Eye size={16} />
                        <span>Detalhes</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Detalhes do Cliente */}
      {selectedClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Detalhes do Cliente</h2>
                <button
                  onClick={() => setSelectedClient(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Informações Pessoais</h3>
                  <div className="space-y-2">
                    <p><strong>Nome:</strong> {selectedClient.name}</p>
                    <p><strong>Email:</strong> {selectedClient.email}</p>
                    <p><strong>Telefone:</strong> {selectedClient.phone}</p>
                    <p><strong>CPF:</strong> {selectedClient.cpf}</p>
                    <p><strong>Endereço:</strong> {selectedClient.address}</p>
                    <p><strong>Data de Cadastro:</strong> {new Date(selectedClient.registrationDate).toLocaleDateString('pt-BR')}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Resumo Financeiro</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    {(() => {
                      const balance = getClientBalance(selectedClient.id);
                      return (
                        <>
                          <div className="flex justify-between">
                            <span>Total Pago:</span>
                            <span className="text-green-600 font-semibold">{formatCurrency(balance.paidAmount)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Total Pendente:</span>
                            <span className="text-red-600 font-semibold">{formatCurrency(balance.pendingAmount)}</span>
                          </div>
                          <hr className="my-2" />
                          <div className="flex justify-between">
                            <span>Compras:</span>
                            <span>{selectedClient.totalPurchases} imóveis</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Vendas:</span>
                            <span>{selectedClient.totalSales} imóveis</span>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Histórico de Parcelas */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Histórico de Parcelas</h3>
                <div className="bg-gray-50 rounded-lg">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Parcela</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Valor</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Vencimento</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Pagamento</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {installments
                        .filter(inst => inst.clientId === selectedClient.id)
                        .map((installment) => (
                          <tr key={installment.id}>
                            <td className="px-4 py-3 text-sm">
                              {installment.installmentNumber}/{installment.totalInstallments}
                            </td>
                            <td className="px-4 py-3 text-sm font-medium">
                              {formatCurrency(installment.amount)}
                            </td>
                            <td className="px-4 py-3 text-sm">
                              {new Date(installment.dueDate).toLocaleDateString('pt-BR')}
                            </td>
                            <td className="px-4 py-3 text-sm">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                installment.status === 'paid' 
                                  ? 'bg-green-100 text-green-800'
                                  : installment.status === 'overdue'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {installment.status === 'paid' ? 'Pago' : 
                                 installment.status === 'overdue' ? 'Atrasado' : 'Pendente'}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-sm">
                              {installment.paidDate 
                                ? new Date(installment.paidDate).toLocaleDateString('pt-BR')
                                : '-'
                              }
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clients;