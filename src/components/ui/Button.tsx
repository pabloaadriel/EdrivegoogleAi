import React from 'react';
import { cn } from '../../lib/utils';
import { Zap } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  withZap?: boolean;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', withZap, loading, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-primary text-white hover:bg-primary/90 shadow-soft active:scale-95',
      secondary: 'bg-secondary text-white hover:bg-secondary/90 shadow-soft active:scale-95',
      outline: 'border-2 border-primary text-primary hover:bg-primary/5 active:scale-95',
      ghost: 'text-dark hover:bg-dark/5 active:scale-95 text-gray-400',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'flex h-12 items-center justify-center rounded-2xl px-6 font-semibold transition-all focus:outline-none disabled:opacity-50 disabled:pointer-events-none gap-2',
          variants[variant],
          className
        )}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading ? (
          <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            {withZap && <Zap className="h-4 w-4 fill-current" />}
            {children}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
