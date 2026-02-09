'use client';

import { cn } from '@/lib/utils';
import { Language } from '@/lib/types';

interface LanguageToggleProps {
  current: Language;
  onChange: (lang: Language) => void;
  className?: string;
}

export function LanguageToggle({ current, onChange, className }: LanguageToggleProps) {
  return (
    <div className={cn('inline-flex bg-zinc-100 rounded-lg p-1', className)}>
      <button
        onClick={() => onChange('pl')}
        className={cn(
          'px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200',
          current === 'pl'
            ? 'bg-white text-zinc-900 shadow-sm'
            : 'text-zinc-600 hover:text-zinc-900'
        )}
      >
        PL
      </button>
      <button
        onClick={() => onChange('en')}
        className={cn(
          'px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200',
          current === 'en'
            ? 'bg-white text-zinc-900 shadow-sm'
            : 'text-zinc-600 hover:text-zinc-900'
        )}
      >
        EN
      </button>
    </div>
  );
}
