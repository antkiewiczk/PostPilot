'use client';

import { useState } from 'react';
import { Checkbox } from '@/components/ui/Checkbox';

interface OpeningHoursProps {
  label: string;
  value: Record<string, { open: boolean; start: string; end: string }>;
  onChange: (value: Record<string, { open: boolean; start: string; end: string }>) => void;
  error?: string;
  isPolish?: boolean;
}

const DAYS = [
  { key: 'monday', label: 'Poniedziałek', labelEn: 'Monday' },
  { key: 'tuesday', label: 'Wtorek', labelEn: 'Tuesday' },
  { key: 'wednesday', label: 'Środa', labelEn: 'Wednesday' },
  { key: 'thursday', label: 'Czwartek', labelEn: 'Thursday' },
  { key: 'friday', label: 'Piątek', labelEn: 'Friday' },
  { key: 'saturday', label: 'Sobota', labelEn: 'Saturday' },
  { key: 'sunday', label: 'Niedziela', labelEn: 'Sunday' },
];

export function OpeningHours({ label, value, onChange, error, isPolish = true }: OpeningHoursProps) {
  const days = DAYS.map(d => ({
    ...d,
    label: isPolish ? d.label : d.labelEn
  }));

  const toggleDay = (dayKey: string) => {
    const current = value[dayKey] || { open: false, start: '09:00', end: '18:00' };
    onChange({
      ...value,
      [dayKey]: { ...current, open: !current.open },
    });
  };

  const updateTime = (dayKey: string, field: 'start' | 'end', time: string) => {
    const current = value[dayKey] || { open: false, start: '09:00', end: '18:00' };
    onChange({
      ...value,
      [dayKey]: { ...current, [field]: time },
    });
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
        {label}
      </label>
      
      <div className="space-y-2">
        {days.map((day) => {
          const dayValue = value[day.key] || { open: false, start: '09:00', end: '18:00' };
          return (
            <div
              key={day.key}
              className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${
                dayValue.open ? 'border-[var(--color-primary)]' : 'border-[var(--color-border)]'
              }`}
              style={{
                backgroundColor: dayValue.open ? '#FFF4ED' : 'var(--color-surface)',
              }}
            >
              <Checkbox
                id={day.key}
                checked={dayValue.open}
                onChange={() => toggleDay(day.key)}
              />
              <span className="w-24 font-medium" style={{ color: 'var(--color-text-primary)' }}>
                {day.label}
              </span>
              
              {dayValue.open ? (
                <div className="flex items-center gap-2 flex-1">
                  <input
                    type="time"
                    value={dayValue.start}
                    onChange={(e) => updateTime(day.key, 'start', e.target.value)}
                    className="px-3 py-2 rounded-lg border bg-white text-sm"
                    style={{
                      color: 'var(--color-text-primary)',
                      borderColor: 'var(--color-border)',
                    }}
                  />
                  <span style={{ color: 'var(--color-text-muted)' }}>—</span>
                  <input
                    type="time"
                    value={dayValue.end}
                    onChange={(e) => updateTime(day.key, 'end', e.target.value)}
                    className="px-3 py-2 rounded-lg border bg-white text-sm"
                    style={{
                      color: 'var(--color-text-primary)',
                      borderColor: 'var(--color-border)',
                    }}
                  />
                </div>
              ) : (
                <span className="text-sm italic" style={{ color: 'var(--color-text-muted)' }}>
                  {isPolish ? 'Zamknięte' : 'Closed'}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {error && (
        <p className="text-sm" style={{ color: '#DC2F02' }}>
          {error}
        </p>
      )}
    </div>
  );
}
