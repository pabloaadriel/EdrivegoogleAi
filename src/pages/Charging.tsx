import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { ChargingStatus } from '../components/ui/ChargingStatus';
import { Button } from '../components/ui/Button';
import { Chip } from '../components/ui/Chip';
import { MapPin, Zap, Clock } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { BookingModal } from '../components/ui/BookingModal';
import { ChargingStation } from '../types';

export const Charging = () => {
  const { stations } = useApp();
  const [selectedStation, setSelectedStation] = useState<ChargingStation | null>(null);

  const handleWaze = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://waze.com/ul?q=${encodedAddress}&navigate=yes`, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Estações de recarga</h2>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary/10 rounded-full text-secondary">
          <MapPin size={14} />
          <span className="text-[10px] font-bold uppercase">Mossoró/RN</span>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scroll-hide">
        {['Todos', 'Disponíveis', 'Meus Agendamentos'].map((f) => (
          <Chip key={f} label={f} active={f === 'Todos'} />
        ))}
      </div>

      <div className="space-y-4">
        {stations.map((station) => (
          <Card key={station.id} className="p-4 space-y-4 border border-transparent hover:border-primary/20">
            <div className="flex gap-4">
               <div className="h-14 w-14 rounded-2xl bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100 shadow-inner">
                  <Zap size={24} className="text-secondary" />
               </div>
               <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-dark truncate leading-snug">{station.name}</h3>
                    <button 
                      onClick={() => handleWaze(station.address)}
                      className="h-8 w-8 rounded-lg bg-[#33CCFF]/10 flex items-center justify-center text-[#33CCFF] hover:bg-[#33CCFF]/20 transition-all shadow-sm"
                    >
                       <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 5.34C18.17 4.2 16.71 3.5 15.08 3.5c-2.3 0-4.23 1.39-5.12 3.39-1.2-.6-2.58-.94-4.04-.94-4.14 0-7.5 3.36-7.5 7.5s3.36 7.5 7.5 7.5c.34 0 .66-.02.99-.06.77.94 1.93 1.56 3.25 1.56 2.3 0 4.17-1.87 4.17-4.17v-.12c.57-.1 1.1-.31 1.58-.61.42.3 1.05.7 1.76.7 1.38 0 2.5-1.12 2.5-2.5 0-1.15-.79-2.11-1.85-2.39zM15.42 16.5c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5-1.12-2.5-2.5-2.5zm-8.34-.17c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5 4.5 2 4.5 4.5-2 4.5-4.5 4.5z"/></svg>
                    </button>
                  </div>
                  <div className="flex items-center gap-1 text-gray-400">
                    <MapPin size={12} />
                    <p className="text-[10px] font-medium truncate">{station.address}</p>
                  </div>
               </div>
            </div>

            <div className="flex justify-between items-center border-t border-b border-gray-50 py-3">
               <ChargingStatus status={station.status} />
               <div className="flex items-center gap-4">
                 <div className="text-right">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Potência</p>
                    <p className="text-xs font-bold text-dark">{station.power}</p>
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Preço</p>
                    <p className="text-xs font-bold text-dark">{formatCurrency(station.pricePerKwh)}/kWh</p>
                 </div>
               </div>
            </div>

            <div className="flex gap-3">
               <Button variant="ghost" className="flex-1 h-10 text-xs px-0">Ver detalhes</Button>
               <Button 
                variant="secondary" 
                className="flex-1 h-10 text-xs px-0" 
                withZap
                onClick={() => setSelectedStation(station)}
              >
                Agendar Horário
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="bg-blue-50/50 rounded-2xl p-4 space-y-2 border border-blue-100/50">
         <div className="flex items-center gap-2 text-secondary">
           <Clock size={16} />
           <p className="text-xs font-bold">Política de No-Show</p>
         </div>
         <p className="text-[10px] text-secondary/80 font-medium leading-relaxed">
           As reservas de horário garantem sua prioridade. Caso o carregamento não seja iniciado em até 10 minutos após o horário agendado, a reserva expira e a taxa de agendamento não será reembolsada.
         </p>
      </div>

      <BookingModal 
        isOpen={!!selectedStation}
        onClose={() => setSelectedStation(null)}
        onConfirm={() => {
           setSelectedStation(null);
        }}
        type="recharge"
        title="Agendar Recarga"
        item={{
          name: selectedStation?.name || '',
          description: `Endereço: ${selectedStation?.address} | Potência: ${selectedStation?.power}`,
          price: 15.00 
        }}
      />
    </div>
  );
};
