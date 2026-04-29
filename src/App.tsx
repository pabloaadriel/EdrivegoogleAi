import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Vehicles } from './pages/Vehicles';
import { Charging } from './pages/Charging';
import { Login } from './pages/Login';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'vehicles':
        return <Vehicles />;
      case 'charging':
        return <Charging />;
      case 'reservations':
        return (
          <div className="text-center py-20 space-y-4">
             <p className="text-gray-400 italic">Nenhuma reserva ativa no momento.</p>
             <button onClick={() => setActiveTab('vehicles')} className="text-primary font-bold">Ver frota</button>
          </div>
        );
      case 'profile':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Seu Perfil</h2>
            <div className="bg-white rounded-2xl p-6 shadow-soft space-y-6">
               <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center font-bold text-2xl text-primary">A</div>
                  <div>
                    <h3 className="font-bold">Adriel Pablo</h3>
                    <p className="text-xs text-gray-500 font-medium">Plano Semanal + 1 recarga</p>
                  </div>
               </div>
               
               <div className="pt-4 border-t border-gray-50">
                  <button 
                    onClick={() => setIsAuthenticated(false)}
                    className="w-full py-3 rounded-xl bg-red-50 text-red-500 font-bold text-sm hover:bg-red-100 transition-colors"
                  >
                    Encerrar Sessão
                  </button>
               </div>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderPage()}
      </Layout>
    </AppProvider>
  );
}

