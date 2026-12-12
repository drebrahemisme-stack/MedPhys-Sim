import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'sm' | 'md' | 'lg';
  title?: ReactNode;
}

const padMap = { sm: 'p-4', md: 'p-6', lg: 'p-8' };

export function Card({ padding = 'md', title, className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn('bg-surface-elevated border border-border shadow-sm', padMap[padding], className)}
      style={{ borderRadius: '0.75rem' }}
      {...rest}
    >
      {title && <h3 className="text-xl font-semibold mb-4">{title}</h3>}
      {children}
    </div>
  );
}
