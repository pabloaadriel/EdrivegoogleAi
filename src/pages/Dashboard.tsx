import React from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { BatteryIndicator } from '../components/ui/BatteryIndicator';
import { Button } from '../components/ui/Button';
import { TrendingUp, Calendar, Zap, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

export const Dashboard = () => {
  const { user, vehicles } = useApp();
  const activeRental = vehicles.find(v => v.id === user.activeRentalId);

  return (
    <div className="space-y-6">
      {/* Aluguel Ativo */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400">Aluguel ativo</h2>
        {activeRental ? (
          <Card className="flex items-center gap-4 p-4">
             <div className="h-20 w-32 rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden">
                <img src={activeRental.image} alt={activeRental.model} className="object-cover h-full w-full" referrerPolicy="no-referrer" />
             </div>
             <div className="flex-1 space-y-1">
                <h3 className="font-bold text-lg">{activeRental.model}</h3>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-gray-500 font-medium">Placa: {activeRental.plate}</p>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold">Em andamento</span>
                </div>
             </div>
          </Card>
        ) : (
          <Card className="p-8 text-center space-y-4">
             <p className="text-gray-500">Você não tem nenhum aluguel ativo no momento.</p>
             <Button className="w-full">Reservar agora</Button>
          </Card>
        )}
      </section>

      {/* Bateria Status */}
      {activeRental && (
        <Card className="p-6">
          <BatteryIndicator percentage={activeRental.battery} autonomy={activeRental.rangeKm} />
        </Card>
      )}

      {/* Próxima Recarga */}
      <Card className="p-5 flex items-center justify-between border-l-4 border-l-secondary">
        <div className="space-y-1">
          <p className="text-sm font-bold text-dark">Próxima recarga gratuita</p>
          <div className="flex items-center gap-1.5">
             <Calendar size={14} className="text-secondary" />
             <p className="text-xs text-gray-500 font-medium">Disponível em <span className="text-secondary font-bold">3 dias</span></p>
          </div>
        </div>
        <div className="h-10 w-10 rounded-xl bg-secondary/10 flex items-center justify-center">
           <Zap size={20} className="text-secondary fill-secondary/20" />
        </div>
      </Card>

      {/* Economia */}
      <Card className="p-5 overflow-hidden relative group">
        <div className="space-y-4 z-10 relative">
          <div className="space-y-1">
            <p className="text-sm font-bold text-gray-500">Economia real acumulada</p>
            <p className="text-2xl font-bold text-primary">{formatCurrency(user.totalSaved)}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 py-3 border-t border-gray-50">
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-400">Custo p/ KM (Gasolina)</p>
              <p className="text-sm font-bold text-red-500">R$ 0,58</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-400">Custo p/ KM (Elétrico)</p>
              <p className="text-sm font-bold text-primary">R$ 0,12</p>
            </div>
          </div>

          <div className="bg-primary/10 rounded-xl p-3">
             <p className="text-[11px] font-semibold text-primary">
               Sua economia é de <span className="font-bold">R$ 0,46 por cada KM rodado</span> em relação a um carro flex.
             </p>
          </div>
        </div>
        <div className="absolute -right-4 -bottom-4 h-24 w-24 bg-primary/5 rounded-full blur-2xl transition-all" />
      </Card>

      {/* Dica do dia */}
      <div className="bg-primary/5 rounded-2xl p-4 flex gap-3 items-start border border-primary/10">
         <AlertCircle size={18} className="text-primary mt-0.5" />
         <p className="text-xs text-primary font-medium leading-relaxed">
           Motorista, recarregar entre <span className="font-bold">22:00 e 05:00</span> garante <span className="font-bold">15% de economia</span> extra no seu plano.
         </p>
      </div>
    </div>
  );
};
