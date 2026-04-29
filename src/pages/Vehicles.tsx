import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Chip } from '../components/ui/Chip';
import { PriceTag } from '../components/ui/PriceTag';
import { Battery, MapPin, Clock, Zap } from 'lucide-react';
import { BookingModal } from '../components/ui/BookingModal';
import { Vehicle } from '../types';

export const Vehicles = () => {
  const { vehicles } = useApp();
  const [filter, setFilter] = useState('Todas');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const filteredVehicles = filter === 'Todas' 
    ? vehicles 
    : vehicles.filter(v => v.category === filter); 

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Frota disponível</h2>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scroll-hide">
        {['Todas', 'Econômica', 'Conforto', 'Premium'].map((cat) => (
          <Chip 
            key={cat} 
            label={cat} 
            active={filter === cat} 
            onClick={() => setFilter(cat)} 
          />
        ))}
      </div>

      <div className="grid gap-4">
        {filteredVehicles.map((vehicle) => (
          <Card key={vehicle.id} className="p-0 overflow-hidden flex flex-col">
            <div className="relative h-48 bg-gray-50">
              <img 
                src={vehicle.image} 
                alt={vehicle.model} 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 flex gap-2">
                 <span className="bg-white/90 backdrop-blur rounded-lg px-2 py-1 text-[10px] font-bold shadow-sm">
                   {vehicle.brand}
                 </span>
                 <span className="bg-dark/80 backdrop-blur rounded-lg px-2 py-1 text-[10px] font-bold text-white shadow-sm">
                   {vehicle.category}
                 </span>
                 <span className={`px-2 py-1 rounded-lg text-[10px] font-bold text-white shadow-sm ${vehicle.status === 'available' ? 'bg-primary' : 'bg-orange-500'}`}>
                   {vehicle.status === 'available' ? 'Livre' : 'Já Reservado'}
                 </span>
              </div>
            </div>
            
            <div className="p-5 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold">{vehicle.model}</h3>
                  <p className="text-xs text-gray-500 font-medium">Placa: {vehicle.plate}</p>
                </div>
                <PriceTag price={vehicle.pricePerDay} unit="dia" />
              </div>

              <div className="flex flex-col gap-3 py-3 border-y border-gray-50">
                <div className="flex justify-between items-center text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Battery size={16} className={vehicle.battery < 30 ? "text-red-500" : "text-primary"} />
                    <span className="text-xs font-semibold">{vehicle.battery}% <span className="text-gray-300 ml-1">({vehicle.rangeKm}km)</span></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Zap size={14} className="text-yellow-500" />
                    <span className="text-xs font-semibold text-gray-500">Max: {vehicle.maxRangeKm}km</span>
                  </div>
                </div>

                {vehicle.battery < 100 && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-primary/5 rounded-xl">
                    <Clock size={12} className="text-primary" />
                    <p className="text-[10px] font-bold text-primary italic uppercase tracking-wider">
                      Pronto em aproximadamente {Math.floor((100 - vehicle.battery) * 1.5)} minutos
                    </p>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center text-gray-400">
                <div className="flex items-center gap-1.5">
                   <MapPin size={14} />
                   <span className="text-xs font-semibold">2,4 km de você</span>
                </div>
              </div>

              <Button 
                className="w-full" 
                variant={vehicle.status === 'available' ? 'primary' : 'ghost'} 
                disabled={vehicle.status !== 'available'}
                onClick={() => setSelectedVehicle(vehicle)}
              >
                {vehicle.status === 'available' ? 'Reservar agora' : 'Já Reservado'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <BookingModal 
        isOpen={!!selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onConfirm={() => {
           setSelectedVehicle(null);
        }}
        type="vehicle"
        title="Reservar Veículo"
        item={{
          name: selectedVehicle?.model || '',
          description: `Placa: ${selectedVehicle?.plate} | Autonomia: ${selectedVehicle?.rangeKm}km`,
          price: selectedVehicle?.pricePerDay || 0,
          image: selectedVehicle?.image
        }}
      />
    </div>
  );
};
