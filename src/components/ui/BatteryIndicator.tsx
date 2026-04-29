import React from 'react';
import { cn } from '../../lib/utils';

export const BatteryIndicator = ({ percentage, autonomy }: { percentage: number; autonomy?: number }) => {
  const getBatteryColor = (pct: number) => {
    if (pct > 50) return 'bg-primary';
    if (pct > 20) return 'bg-yellow-400';
    return 'bg-red-500';
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between items-end">
        <div className="space-y-0.5">
          <p className="text-xs text-gray-400 font-medium">Bateria</p>
          <p className="text-2xl font-bold leading-none">{percentage}%</p>
        </div>
        {autonomy && (
          <div className="text-right">
             <p className="text-xs text-gray-400 font-medium">Autonomia estimada</p>
             <p className="text-sm font-semibold">{autonomy} km</p>
          </div>
        )}
      </div>
      <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
        <div 
          className={cn("h-full transition-all duration-1000", getBatteryColor(percentage))}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
