import React, { useState } from 'react';
import { Search, Plus, Eye, MapPin, Home, Building } from 'lucide-react';
import { useFinancialData } from '../hooks/useFinancialData';
import { Property } from '../types';

const Properties: React.FC = () => {
  const { properties, clients } = useFinancialData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      available: 'bg-green-100 text-green-800',
      sold: 'bg-blue-100 text-blue-800',
      rented: 'bg-purple-100 text-purple-800',
      reserved: 'bg-yellow-100 text-yellow-800'
    };
    const labels = {
      available: 'Disponível',
      sold: 'Vendido',
      rented: 'Alugado',
      reserved: 'Reservado'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'apartment':
        return <Building className="text-blue-600" size={20} />;
      case 'house':
        return <Home className="text-green-600" size={20} />;
      case 'commercial':
        return <Building className="text-purple-600" size={20} />;
      case 'land':
        return <MapPin className="text-orange-600" size={20} />;
      default:
        return <Home className="text-gray-600" size={20} />;
    }
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      apartment: 'Apartamento',
      house: 'Casa',
      commercial: 'Comercial',
      land: 'Terreno'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const filteredProperties = properties.filter(property => {
    const matchesSearch = 
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || property.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getClientName = (clientId?: string) => {
    if (!clientId) return '-';
    const client = clients.find(c => c.id === clientId);
    return client?.name || '-';
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestão de Imóveis</h1>
          <p className="text-gray-600">Controle completo do portfólio de imóveis</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus size={20} />
          <span>Novo Imóvel</span>
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-md mb-6 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar por título ou endereço..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Todos os Status</option>
            <option value="available">Disponível</option>
            <option value="sold">Vendido</option>
            <option value="rented">Alugado</option>
            <option value="reserved">Reservado</option>
          </select>
        </div>
      </div>

      {/* Cards de Imóveis */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {filteredProperties.map((property) => (
          <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 right-4">
                {getStatusBadge(property.status)}
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900 truncate">{property.title}</h3>
                {getTypeIcon(property.type)}
              </div>
              
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin size={16} className="mr-1" />
                <span className="text-sm truncate">{property.address}</span>
              </div>
              
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-600">{getTypeLabel(property.type)}</span>
                <span className="text-lg font-bold text-blue-600">{formatCurrency(property.price)}</span>
              </div>
              
              <div className="grid grid-cols-3 gap-2 text-sm text-gray-600 mb-4">
                <div>
                  <span className="font-medium">{property.area}m²</span>
                </div>
                {property.bedrooms && (
                  <div>
                    <span className="font-medium">{property.bedrooms}</span> quartos
                  </div>
                )}
                {property.bathrooms && (
                  <div>
                    <span className="font-medium">{property.bathrooms}</span> banheiros
                  </div>
                )}
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  Cliente: {getClientName(property.clientId)}
                </span>
                <button
                  onClick={() => setSelectedProperty(property)}
                  className="text-blue-600 hover:text-blue-800 flex items-center space-x-1 text-sm transition-colors"
                >
                  <Eye size={16} />
                  <span>Detalhes</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabela de Imóveis */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Lista Completa de Imóveis</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Imóvel</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Preço</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProperties.map((property) => (
                <tr key={property.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-12 h-12 rounded-lg object-cover mr-4"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{property.title}</div>
                        <div className="text-sm text-gray-500">{property.address}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getTypeIcon(property.type)}
                      <span className="ml-2 text-sm text-gray-900">{getTypeLabel(property.type)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{formatCurrency(property.price)}</div>
                    <div className="text-sm text-gray-500">{property.area}m²</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(property.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {getClientName(property.clientId)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(property.createdAt).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => setSelectedProperty(property)}
                      className="text-blue-600 hover:text-blue-900 text-sm transition-colors"
                    >
                      Ver detalhes
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Detalhes do Imóvel */}
      {selectedProperty && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Detalhes do Imóvel</h2>
                <button
                  onClick={() => setSelectedProperty(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <img
                    src={selectedProperty.images[0]}
                    alt={selectedProperty.title}
                    className="w-full h-64 object-cover rounded-lg mb-4"
                  />
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Informações Básicas</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Tipo:</span>
                          <div className="flex items-center mt-1">
                            {getTypeIcon(selectedProperty.type)}
                            <span className="ml-2">{getTypeLabel(selectedProperty.type)}</span>
                          </div>
                        </div>
                        <div>
                          <span className="font-medium">Status:</span>
                          <div className="mt-1">{getStatusBadge(selectedProperty.status)}</div>
                        </div>
                        <div>
                          <span className="font-medium">Área:</span>
                          <p>{selectedProperty.area}m²</p>
                        </div>
                        <div>
                          <span className="font-medium">Preço:</span>
                          <p className="text-blue-600 font-semibold">{formatCurrency(selectedProperty.price)}</p>
                        </div>
                        {selectedProperty.bedrooms && (
                          <div>
                            <span className="font-medium">Quartos:</span>
                            <p>{selectedProperty.bedrooms}</p>
                          </div>
                        )}
                        {selectedProperty.bathrooms && (
                          <div>
                            <span className="font-medium">Banheiros:</span>
                            <p>{selectedProperty.bathrooms}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Descrição</h3>
                      <p className="text-gray-600">{selectedProperty.description}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Localização</h3>
                    <div className="flex items-start">
                      <MapPin className="text-gray-400 mr-2 mt-1" size={16} />
                      <p className="text-gray-600">{selectedProperty.address}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Informações do Cliente</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-medium">{getClientName(selectedProperty.clientId)}</p>
                      <p className="text-sm text-gray-600">
                        Status: {getStatusBadge(selectedProperty.status)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Histórico</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Data de Cadastro:</span>
                        <span>{new Date(selectedProperty.createdAt).toLocaleDateString('pt-BR')}</span>
                      </div>
                      {selectedProperty.soldAt && (
                        <div className="flex justify-between text-sm">
                          <span>Data de Venda:</span>
                          <span>{new Date(selectedProperty.soldAt).toLocaleDateString('pt-BR')}</span>
                        </div>
                      )}
                      {selectedProperty.rentedAt && (
                        <div className="flex justify-between text-sm">
                          <span>Data de Locação:</span>
                          <span>{new Date(selectedProperty.rentedAt).toLocaleDateString('pt-BR')}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                      Editar
                    </button>
                    <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
                      Gerar Relatório
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Properties;