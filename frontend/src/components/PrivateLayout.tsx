import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Dashboard from '../pages/Dashboard';
import ToursPageEnhanced from '../pages/ToursPageEnhanced';
import UsersPage from '../pages/UsersPage';

const PrivateLayout: React.FC = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'tours':
        return <ToursPageEnhanced />;
      case 'clients':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
            <p className="mt-4 text-gray-600">
              Módulo de gestión de clientes - En desarrollo
            </p>
          </div>
        );
      case 'reports':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900">Reportes</h1>
            <p className="mt-4 text-gray-600">
              Módulo de reportes y estadísticas - En desarrollo
            </p>
          </div>
        );
      case 'users':
        return <UsersPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        <Sidebar 
          activeSection={activeSection} 
          setActiveSection={setActiveSection} 
        />
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default PrivateLayout;
