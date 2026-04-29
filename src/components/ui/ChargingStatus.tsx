import React from 'react';
import { cn } from '../../lib/utils';

export const ChargingStatus = ({ status }: { status: 'free' | 'busy' | 'reserved' }) => {
  const configs = {
    free: { label: 'Livre', color: 'bg-primary', text: 'text-primary' },
    busy: { label: 'Ocupado', color: 'bg-red-500', text: 'text-red-500' },
    reserved: { label: 'Reservado', color: 'bg-secondary', text: 'text-secondary' },
  };

  return (
    <div className="flex items-center gap-2">
      <div className={cn("h-2 w-2 rounded-full", configs[status].color)} />
      <span className={cn("text-xs font-semibold uppercase tracking-wider", configs[status].text)}>
        {configs[status].label}
      </span>
    </div>
  );
};
