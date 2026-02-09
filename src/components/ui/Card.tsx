'use client';

import { cn } from '@/lib/utils';
import { HTMLAttributes, forwardRef } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  selected?: boolean;
  clickable?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, selected, clickable, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'p-5 rounded-2xl border-2 bg-white transition-all duration-200',
          {
            'border-[var(--color-primary)]': selected,
            'border-[var(--color-border)] hover:border-[var(--color-primary)] hover:shadow-md': !selected && clickable,
            'border-[var(--color-border)]': !selected && !clickable,
            'cursor-pointer': clickable,
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
