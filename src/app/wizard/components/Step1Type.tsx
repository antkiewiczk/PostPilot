'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { translations } from '@/lib/i18n';
import { BusinessType } from '@/lib/types';
import { Scissors, Utensils } from 'lucide-react';

interface Step1TypeProps {
  t: typeof translations['pl'];
  selected: BusinessType | null;
  onSelect: (type: BusinessType) => void;
  onNext: () => void;
}

export function Step1Type({ t, selected, onSelect, onNext }: Step1TypeProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-zinc-900">{t.wizard.step1.title}</h2>
        <p className="text-zinc-600">{t.wizard.step1.subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card
          clickable
          selected={selected === 'hairdresser'}
          onClick={() => onSelect('hairdresser')}
          className="flex flex-col items-center gap-4 py-8"
        >
          <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center">
            <Scissors className="w-8 h-8 text-zinc-700" />
          </div>
          <span className="font-semibold text-lg">{t.wizard.step1.hairdresser}</span>
        </Card>

        <Card
          clickable
          selected={selected === 'restaurant'}
          onClick={() => onSelect('restaurant')}
          className="flex flex-col items-center gap-4 py-8"
        >
          <div className="w-16 h-16 rounded-full bg-zinc-100 flex items-center justify-center">
            <Utensils className="w-8 h-8 text-zinc-700" />
          </div>
          <span className="font-semibold text-lg">{t.wizard.step1.restaurant}</span>
        </Card>
      </div>

      <Button
        onClick={onNext}
        disabled={!selected}
        className="w-full"
        size="lg"
      >
        {t.common.next}
      </Button>
    </div>
  );
}
