import React from 'react';
import { cn } from '../../lib/utils';

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  active?: boolean;
}

export const Chip: React.FC<ChipProps> = ({ label, active, onClick, className, ...props }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-4 py-2 rounded-full text-sm font-medium transition-all active:scale-95',
        active 
          ? 'bg-primary text-white shadow-soft' 
          : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50',
        className
      )}
      {...props}
    >
      {label}
    </button>
  );
};
