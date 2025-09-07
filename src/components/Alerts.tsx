import React, { useState } from 'react';
import { AlertTriangle, Bell, CheckCircle, Clock, X } from 'lucide-react';
import { useFinancialData } from '../hooks/useFinancialData';

const Alerts: React.FC = () => {
  const { alerts: initialAlerts, accounts, installments } = useFinancialData();
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState('all');

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="text-red-600" size={20} />;
      case 'high':
        return <AlertTriangle className="text-orange-600" size={20} />;
      case 'medium':
        return <Bell className="text-yellow-600" size={20} />;
      case 'low':
        return <Clock className="text-blue-600" size={20} />;
      default:
        return <Bell className="text-gray-600" size={20} />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'border-l-red-500 bg-red-50';
      case 'high':
        return 'border-l-orange-500 bg-orange-50';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'low':
        return 'border-l-blue-500 bg-blue-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getSeverityLabel = (severity: string) => {
    const labels = {
      critical: 'Crítico',
      high: 'Alto',
      medium: 'Médio',
      low: 'Baixo'
    };
    return labels[severity as keyof typeof labels] || severity;
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      payment: 'Pagamento',
      installment: 'Parcela',
      contract: 'Contrato',
      maintenance: 'Manutenção'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const markAsResolved = (alertId: string) => {
    setAlerts(prevAlerts =>
      prevAlerts.map(alert =>
        alert.id === alertId ? { ...alert, resolved: true } : alert
      )
    );
  };

  const dismissAlert = (alertId: string) => {
    setAlerts(prevAlerts => prevAlerts.filter(alert => alert.id !== alertId));
  };

  // Gerar alertas automáticos baseados nos dados
  type Alert = {
    id: string;
    type: string;
    severity: string;
    title: string;
    description: string;
    date: string;
    resolved: boolean;
  };

  const generateAutomaticAlerts = () => {
    const automaticAlerts: Alert[] = [];

    // Alertas de contas atrasadas
    const overdueAccounts = accounts.filter(account => account.status === 'overdue');
    overdueAccounts.forEach((account) => {
      const daysOverdue = Math.floor((new Date().getTime() - new Date(account.dueDate).getTime()) / (1000 * 3600 * 24));
      automaticAlerts.push({
        id: `auto-account-${account.id}`,
        type: 'payment',
        severity: daysOverdue > 30 ? 'critical' : daysOverdue > 15 ? 'high' : 'medium',
        title: `${account.type === 'receivable' ? 'Recebimento' : 'Pagamento'} em Atraso`,
        description: `${account.description} está ${daysOverdue} dias em atraso`,
        date: new Date().toISOString().split('T')[0],
        resolved: false
      });
    });

    // Alertas de parcelas próximas do vencimento
    const upcomingInstallments = installments.filter(inst => {
      const dueDate = new Date(inst.dueDate);
      const today = new Date();
      const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
      return diffDays <= 7 && diffDays >= 0 && inst.status === 'pending';
    });

    upcomingInstallments.forEach((installment) => {
      const daysUntilDue = Math.ceil((new Date(installment.dueDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
      automaticAlerts.push({
        id: `auto-installment-${installment.id}`,
        type: 'installment',
        severity: daysUntilDue <= 3 ? 'high' : 'medium',
        title: 'Parcela Próxima do Vencimento',
        description: `Parcela ${installment.installmentNumber} vence em ${daysUntilDue} dias`,
        date: new Date().toISOString().split('T')[0],
        resolved: false
      });
    });

    return automaticAlerts;
  };

  const allAlerts = [...alerts, ...generateAutomaticAlerts()];

  const filteredAlerts = allAlerts.filter(alert => {
    if (filter === 'all') return true;
    if (filter === 'unresolved') return !alert.resolved;
    return alert.severity === filter;
  });

  const alertCounts = {
    total: allAlerts.length,
    unresolved: allAlerts.filter(a => !a.resolved).length,
    critical: allAlerts.filter(a => a.severity === 'critical').length,
    high: allAlerts.filter(a => a.severity === 'high').length,
    medium: allAlerts.filter(a => a.severity === 'medium').length,
    low: allAlerts.filter(a => a.severity === 'low').length
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sistema de Alertas</h1>
        <p className="text-gray-600">Monitore pagamentos pendentes e eventos importantes</p>
      </div>

      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">{alertCounts.total}</p>
            </div>
            <Bell className="text-gray-500" size={20} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Não Resolvidos</p>
              <p className="text-2xl font-bold text-orange-600">{alertCounts.unresolved}</p>
            </div>
            <AlertTriangle className="text-orange-500" size={20} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-600">Críticos</p>
              <p className="text-2xl font-bold text-red-600">{alertCounts.critical}</p>
            </div>
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-600">Altos</p>
              <p className="text-2xl font-bold text-orange-600">{alertCounts.high}</p>
            </div>
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-600">Médios</p>
              <p className="text-2xl font-bold text-yellow-600">{alertCounts.medium}</p>
            </div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600">Baixos</p>
              <p className="text-2xl font-bold text-blue-600">{alertCounts.low}</p>
            </div>
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-md mb-6 p-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'all' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Todos ({alertCounts.total})
          </button>
          <button
            onClick={() => setFilter('unresolved')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'unresolved' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Não Resolvidos ({alertCounts.unresolved})
          </button>
          <button
            onClick={() => setFilter('critical')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'critical' 
                ? 'bg-red-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Críticos ({alertCounts.critical})
          </button>
          <button
            onClick={() => setFilter('high')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'high' 
                ? 'bg-orange-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Altos ({alertCounts.high})
          </button>
          <button
            onClick={() => setFilter('medium')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'medium' 
                ? 'bg-yellow-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Médios ({alertCounts.medium})
          </button>
          <button
            onClick={() => setFilter('low')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'low' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Baixos ({alertCounts.low})
          </button>
        </div>
      </div>

      {/* Lista de Alertas */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <CheckCircle className="mx-auto mb-4 text-green-500" size={48} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum alerta encontrado</h3>
            <p className="text-gray-500">
              {filter === 'all' 
                ? 'Não há alertas no momento.' 
                : `Não há alertas com o filtro "${filter}" selecionado.`
              }
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div 
              key={alert.id} 
              className={`bg-white rounded-lg shadow-md border-l-4 ${getSeverityColor(alert.severity)} ${
                alert.resolved ? 'opacity-60' : ''
              }`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    {getSeverityIcon(alert.severity)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className={`text-lg font-semibold ${alert.resolved ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                          {alert.title}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          alert.severity === 'critical' ? 'bg-red-100 text-red-800' :
                          alert.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                          alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {getSeverityLabel(alert.severity)}
                        </span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                          {getTypeLabel(alert.type)}
                        </span>
                        {alert.resolved && (
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                            Resolvido
                          </span>
                        )}
                      </div>
                      <p className={`text-gray-600 mb-2 ${alert.resolved ? 'line-through' : ''}`}>
                        {alert.description}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(alert.date).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {!alert.resolved && (
                      <button
                        onClick={() => markAsResolved(alert.id)}
                        className="text-green-600 hover:text-green-800 p-2 rounded-lg hover:bg-green-50 transition-colors"
                        title="Marcar como resolvido"
                      >
                        <CheckCircle size={20} />
                      </button>
                    )}
                    <button
                      onClick={() => dismissAlert(alert.id)}
                      className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      title="Dispensar alerta"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Alerts;