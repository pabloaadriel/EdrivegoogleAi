import React from 'react';
import { cn, formatCurrency } from '../../lib/utils';

export const PriceTag = ({ price, unit, className }: { price: number; unit?: string, className?: string }) => {
  return (
    <div className={cn("flex items-baseline gap-1", className)}>
      <span className="text-xs font-medium text-gray-400">R$</span>
      <span className="text-xl font-bold text-dark">{price.toFixed(2).replace('.', ',')}</span>
      {unit && <span className="text-xs font-medium text-gray-400">/{unit}</span>}
    </div>
  );
};
