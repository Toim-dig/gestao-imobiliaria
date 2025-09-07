import React from 'react';
import { 
  Home, 
  Users, 
  Building2, 
  CreditCard, 
  FileText, 
  TrendingUp,
  Bell,
  Settings
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'clients', icon: Users, label: 'Clientes' },
    { id: 'properties', icon: Building2, label: 'Imóveis' },
    { id: 'accounts', icon: CreditCard, label: 'Contas' },
    { id: 'reports', icon: FileText, label: 'Relatórios' },
    { id: 'analytics', icon: TrendingUp, label: 'Análise Financeira' },
    { id: 'alerts', icon: Bell, label: 'Alertas' },
    { id: 'settings', icon: Settings, label: 'Configurações' }
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6">
        <h1 className="text-xl font-bold text-blue-400 mb-8">Imobiliária RGR</h1>
        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;