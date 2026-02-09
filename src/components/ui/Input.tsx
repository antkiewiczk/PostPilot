'use client';

import { cn } from '@/lib/utils';
import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, type = 'text', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {label}
          </label>
        )}
        <input
          type={type}
          ref={ref}
          className={cn(
            'w-full px-4 py-3 rounded-xl border bg-white transition-all duration-200',
            'placeholder:text-[var(--color-text-muted)]',
            'focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent',
            error && 'border-[#DC2F02] focus:ring-[#DC2F02]',
            className
          )}
          style={{
            color: 'var(--color-text-primary)',
            borderColor: error ? '#DC2F02' : 'var(--color-border)',
          }}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm" style={{ color: '#DC2F02' }}>{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
