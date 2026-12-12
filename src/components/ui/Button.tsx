import { ButtonHTMLAttributes, forwardRef, ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Spinner } from './Feedback';

type Size = 'sm' | 'md' | 'lg';
type Kind = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: Size;
  kind?: Kind;
  loading?: boolean;
  icon?: ReactNode;
}

const sizeMap: Record<Size, string> = {
  sm: 'h-8 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-base gap-2',
  lg: 'h-12 px-6 text-lg gap-2.5',
};

const kindMap: Record<Kind, string> = {
  primary: 'text-accent hover:text-accent/80',
  secondary: 'text-text hover:text-dim',
  ghost: 'bg-transparent shadow-none text-dim hover:text-text hover:shadow-out hover:bg-bg',
  danger: 'text-high hover:text-high/80',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ size = 'md', kind = 'primary', loading, icon, className, children, disabled, ...rest }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-bold select-none',
        'bg-bg rounded-soft transition-all duration-200 ease-out',
        'active:shadow-btn-in active:scale-[0.98]',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:shadow-none',
        kind !== 'ghost' && 'shadow-btn-out',
        sizeMap[size],
        kindMap[kind],
        className
      )}
      {...rest}
    >
      {loading ? <Spinner size="sm" /> : icon}
      {children}
    </button>
  )
);
Button.displayName = 'Button';
