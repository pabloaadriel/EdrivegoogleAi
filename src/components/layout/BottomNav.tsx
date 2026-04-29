import React from 'react';
import { Home, Car, Zap, Calendar, User as UserIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
  const tabs = [
    { id: 'dashboard', icon: Home, label: 'Início' },
    { id: 'vehicles', icon: Car, label: 'Veículos' },
    { id: 'charging', icon: Zap, label: 'Recargas' },
    { id: 'reservations', icon: Calendar, label: 'Reservas' },
    { id: 'profile', icon: UserIcon, label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-2 pb-6 pt-2 z-50 flex justify-around items-center">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              'flex flex-col items-center gap-1 transition-all duration-300 px-4 py-2 rounded-xl active:scale-90',
              isActive ? 'text-primary scale-110' : 'text-gray-400'
            )}
          >
            <Icon size={22} className={cn(isActive && 'fill-primary/20')} />
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
