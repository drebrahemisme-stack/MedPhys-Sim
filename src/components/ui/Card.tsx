import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  padding?: 'sm' | 'md' | 'lg';
  title?: ReactNode;
}

const padMap = { sm: 'p-4', md: 'p-6', lg: 'p-8' };

export function Card({ padding = 'md', title, className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        'bg-card shadow-out rounded-soft transition-shadow duration-300',
        padMap[padding], 
        className
      )}
      {...rest}
    >
      {title && <h3 className="text-xl font-bold mb-4 text-text">{title}</h3>}
      {children}
    </div>
  );
}
