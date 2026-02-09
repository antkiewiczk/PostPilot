'use client';

import { cn } from '@/lib/utils';
import { InputHTMLAttributes, forwardRef } from 'react';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => {
    return (
      <label className={cn('flex items-center gap-3 cursor-pointer group', className)}>
        <input
          type="checkbox"
          ref={ref}
          id={id}
          className={cn(
            'w-5 h-5 rounded border-zinc-300 text-zinc-900',
            'focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2',
            'transition-all duration-200',
            'cursor-pointer'
          )}
          {...props}
        />
        {label && (
          <span className="text-zinc-700 group-hover:text-zinc-900 transition-colors">
            {label}
          </span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
