'use client';

import { cn } from '@/lib/utils';

interface ProgressBarProps {
  current: number;
  total: number;
  className?: string;
}

export function ProgressBar({ current, total, className }: ProgressBarProps) {
  const progress = Math.min((current / total) * 100, 100);

  return (
    <div className={cn('w-full', className)}>
      <div
        className="flex justify-between text-sm mb-2"
        style={{ color: 'var(--color-text-secondary)' }}
      >
        <span>Krok {current} z {total}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div
        className="w-full h-2 rounded-full overflow-hidden"
        style={{ backgroundColor: 'var(--color-border)' }}
      >
        <div
          className="h-full transition-all duration-300 ease-out"
          style={{
            width: `${progress}%`,
            backgroundColor: 'var(--color-primary)',
          }}
        />
      </div>
    </div>
  );
}
