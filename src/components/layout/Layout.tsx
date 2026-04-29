import React from 'react';
import { useApp } from '../../context/AppContext';
import { BottomNav } from './BottomNav';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Layout = ({ children, activeTab, setActiveTab }: LayoutProps) => {
  return (
    <div className="min-h-screen pb-24 max-w-lg mx-auto bg-bg relative">
      <Header />
      <main className="px-5 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {children}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

const Header = () => {
  const { user } = useApp();
  
  return (
    <header className="px-5 pt-8 flex justify-between items-start">
      <div>
        <h1 className="text-xl font-bold text-dark leading-tight">{user.name}</h1>
        <p className="text-sm text-gray-500 font-medium">Pronto para mais um dia de grandes conquistas?</p>
      </div>
      <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center border border-gray-100 shadow-soft cursor-pointer hover:bg-gray-50 transition-colors">
        <div className="h-5 w-5 rounded-full border-2 border-primary border-t-transparent animate-spin-slow opacity-20 absolute" />
        <span className="text-lg">👤</span>
      </div>
    </header>
  );
};
