import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, BarChart3, PieChart } from 'lucide-react';
import { useFinancialData } from '../hooks/useFinancialData';

const Analytics: React.FC = () => {
  const { accounts, properties, financialSummary } = useFinancialData();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  // Dados para análise mensal (mock data para demonstração)
  const monthlyData = [
    { month: 'Jan', revenue: 85000, expenses: 45000 },
    { month: 'Fev', revenue: 92000, expenses: 48000 },
    { month: 'Mar', revenue: 78000, expenses: 52000 },
    { month: 'Abr', revenue: 105000, expenses: 55000 },
    { month: 'Mai', revenue: 88000, expenses: 47000 },
    { month: 'Jun', revenue: 95000, expenses: 49000 }
  ];

  // Análise por categoria
  const categoryAnalysis = accounts
    .filter(a => a.type === 'payable' && a.status === 'paid')
    .reduce((acc, account) => {
      acc[account.category] = (acc[account.category] || 0) + account.amount;
      return acc;
    }, {} as Record<string, number>);

  const totalCategoryExpenses = Object.values(categoryAnalysis).reduce((sum, amount) => sum + amount, 0);

  // Análise de propriedades por tipo
  const propertyTypeAnalysis = properties.reduce((acc, property) => {
    acc[property.type] = (acc[property.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const propertyTypeRevenue = properties
    .filter(p => p.status === 'sold')
    .reduce((acc, property) => {
      acc[property.type] = (acc[property.type] || 0) + property.price;
      return acc;
    }, {} as Record<string, number>);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Análise Financeira</h1>
        <p className="text-gray-600">Análise detalhada de receitas, despesas e performance</p>
      </div>

      {/* KPIs Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Receita Total</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(financialSummary.totalRevenue)}
              </p>
              <p className="text-xs text-green-500 flex items-center mt-1">
                <TrendingUp size={12} className="mr-1" />
                +12% vs mês anterior
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <DollarSign className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Despesas Totais</p>
              <p className="text-2xl font-bold text-red-600">
                {formatCurrency(financialSummary.totalExpenses)}
              </p>
              <p className="text-xs text-red-500 flex items-center mt-1">
                <TrendingUp size={12} className="mr-1" />
                +8% vs mês anterior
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
              <p className="text-xs text-green-500 flex items-center mt-1">
                <TrendingUp size={12} className="mr-1" />
                +18% vs mês anterior
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <BarChart3 className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Margem de Lucro</p>
              <p className="text-2xl font-bold text-purple-600">
                {((financialSummary.netProfit / financialSummary.totalRevenue) * 100).toFixed(1)}%
              </p>
              <p className="text-xs text-green-500 flex items-center mt-1">
                <TrendingUp size={12} className="mr-1" />
                +5% vs mês anterior
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <PieChart className="text-purple-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Gráfico de Receita vs Despesa (Simulado) */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Receita vs Despesa (Últimos 6 meses)</h3>
          <div className="space-y-4">
            {monthlyData.map((data, index) => {
              const maxValue = Math.max(...monthlyData.map(d => Math.max(d.revenue, d.expenses)));
              const revenuePercentage = (data.revenue / maxValue) * 100;
              const expensePercentage = (data.expenses / maxValue) * 100;
              
              return (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{data.month}</span>
                    <div className="space-x-4">
                      <span className="text-green-600">R: {formatCurrency(data.revenue)}</span>
                      <span className="text-red-600">D: {formatCurrency(data.expenses)}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${revenuePercentage}%` }}
                      ></div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${expensePercentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Análise por Categoria */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Despesas por Categoria</h3>
          <div className="space-y-3">
            {Object.entries(categoryAnalysis).map(([category, amount]) => {
              const percentage = (amount / totalCategoryExpenses) * 100;
              return (
                <div key={category} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{category}</span>
                    <span className="text-gray-600">{formatCurrency(amount)} ({percentage.toFixed(1)}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Análise de Propriedades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Imóveis por Tipo</h3>
          <div className="space-y-3">
            {Object.entries(propertyTypeAnalysis).map(([type, count]) => {
              const percentage = (count / properties.length) * 100;
              const typeLabels = {
                apartment: 'Apartamentos',
                house: 'Casas',
                commercial: 'Comerciais',
                land: 'Terrenos'
              };
              
              return (
                <div key={type} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{typeLabels[type as keyof typeof typeLabels] || type}</span>
                    <span className="text-gray-600">{count} imóveis ({percentage.toFixed(1)}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Receita por Tipo de Imóvel</h3>
          <div className="space-y-3">
            {Object.entries(propertyTypeRevenue).map(([type, revenue]) => {
              const totalSoldRevenue = Object.values(propertyTypeRevenue).reduce((sum, rev) => sum + rev, 0);
              const percentage = totalSoldRevenue > 0 ? (revenue / totalSoldRevenue) * 100 : 0;
              const typeLabels = {
                apartment: 'Apartamentos',
                house: 'Casas',
                commercial: 'Comerciais',
                land: 'Terrenos'
              };
              
              return (
                <div key={type} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{typeLabels[type as keyof typeof typeLabels] || type}</span>
                    <span className="text-gray-600">{formatCurrency(revenue)} ({percentage.toFixed(1)}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Métricas de Performance */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Indicadores de Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">
              {properties.filter(p => p.status === 'sold').length}
            </p>
            <p className="text-sm text-blue-800">Imóveis Vendidos</p>
            <p className="text-xs text-gray-600 mt-1">Este ano</p>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <p className="text-2xl font-bold text-purple-600">
              {properties.filter(p => p.status === 'rented').length}
            </p>
            <p className="text-sm text-purple-800">Imóveis Alugados</p>
            <p className="text-xs text-gray-600 mt-1">Atualmente</p>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">
              {((properties.filter(p => p.status !== 'available').length / properties.length) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-green-800">Taxa de Ocupação</p>
            <p className="text-xs text-gray-600 mt-1">Vendas + Aluguéis</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;