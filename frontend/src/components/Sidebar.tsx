import React from 'react';
import { useAuthStore } from '../stores/authStore';
import { 
  LayoutDashboard, 
  MapPin, 
  Users, 
  FileBarChart, 
  Settings 
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const { user } = useAuthStore();
  
  // Obtener el rol del usuario
  const userRole = user?.roles?.[0]?.name;
  const isAdmin = userRole === 'admin';
  const isEditor = userRole === 'editor';

  const menuItems = [
    {
      id: 'dashboard',
      name: 'Dashboard',
      icon: LayoutDashboard,
      show: true,
    },
    {
      id: 'tours',
      name: 'Tours',
      icon: MapPin,
      show: true, // Todos pueden ver tours
    },
    {
      id: 'clients',
      name: 'Clientes',
      icon: Users,
      show: isAdmin || isEditor, // Solo admin y editor
    },
    {
      id: 'reports',
      name: 'Reportes',
      icon: FileBarChart,
      show: isAdmin || isEditor, // Solo admin y editor
    },
    {
      id: 'users',
      name: 'Usuarios',
      icon: Settings,
      show: isAdmin, // Solo admin
    },
  ];

  const visibleItems = menuItems.filter(item => item.show);

  return (
    <aside className="bg-gray-800 text-white w-64 min-h-screen">
      <nav className="mt-8">
        <div className="px-4 space-y-2">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                  activeSection === item.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5 mr-3" />
                {item.name}
              </button>
            );
          })}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
