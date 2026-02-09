'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { translations } from '@/lib/i18n';
import { Card } from '@/components/ui/Card';
import { Check } from 'lucide-react';

interface Step3SocialProps {
  t: typeof translations['pl'];
  selected: string[];
  onChange: (socialMedia: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export function Step3Social({ t, selected, onChange, onNext, onBack }: Step3SocialProps) {
  const platforms = [
    { id: 'facebook', label: t.wizard.step3.facebook },
    { id: 'instagram', label: t.wizard.step3.instagram },
    { id: 'tiktok', label: t.wizard.step3.tiktok },
    { id: 'google', label: t.wizard.step3.google },
    { id: 'linkedin', label: t.wizard.step3.linkedin },
    { id: 'youtube', label: t.wizard.step3.youtube },
    { id: 'other', label: t.wizard.step3.other },
  ] as const;

  const togglePlatform = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  const handleNext = () => {
    if (selected.length > 0) {
      onNext();
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-zinc-900">{t.wizard.step3.title}</h2>
        <p className="text-zinc-600">{t.wizard.step3.subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {platforms.map((platform) => (
          <Card
            key={platform.id}
            clickable
            selected={selected.includes(platform.id)}
            onClick={() => togglePlatform(platform.id)}
            className="flex items-center gap-3 py-4"
          >
            <div
              className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                selected.includes(platform.id)
                  ? 'bg-zinc-900 border-zinc-900'
                  : 'border-zinc-300'
              }`}
            >
              {selected.includes(platform.id) && (
                <Check className="w-3 h-3 text-white" />
              )}
            </div>
            <span className="font-medium">{platform.label}</span>
          </Card>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          {t.common.back}
        </Button>
        <Button onClick={handleNext} disabled={selected.length === 0} className="flex-1">
          {t.common.next}
        </Button>
      </div>
    </div>
  );
}
