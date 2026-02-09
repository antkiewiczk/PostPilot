'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { translations } from '@/lib/i18n';
import { TargetAudience } from '@/lib/types';
import { Card } from '@/components/ui/Card';

interface Step2DetailsProps {
  t: typeof translations['pl'];
  values: {
    location: string;
    pricingModel: string;
    target: TargetAudience;
  };
  onChange: (values: { location: string; pricingModel: string; target: TargetAudience }) => void;
  onNext: () => void;
  onBack: () => void;
}

export function Step2Details({ t, values, onChange, onNext, onBack }: Step2DetailsProps) {
  const [errors, setErrors] = useState<{ location?: string; pricingModel?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!values.location.trim()) newErrors.location = t.common.required;
    if (!values.pricingModel.trim()) newErrors.pricingModel = t.common.required;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
          {t.wizard.step2.title}
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>{t.wizard.step2.subtitle}</p>
      </div>

      <div className="space-y-5">
        <Input
          label={t.wizard.step2.location}
          placeholder={t.wizard.step2.locationPlaceholder}
          value={values.location}
          onChange={(e) => onChange({ ...values, location: e.target.value })}
          error={errors.location}
        />

        <Input
          label={t.wizard.step2.pricingModel}
          placeholder={t.wizard.step2.pricingPlaceholder}
          value={values.pricingModel}
          onChange={(e) => onChange({ ...values, pricingModel: e.target.value })}
          error={errors.pricingModel}
        />

        <div className="space-y-3">
          <label className="block text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
            {t.wizard.step2.target}
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['premium', 'normal', 'cheap'] as const).map((target) => (
              <Card
                key={target}
                clickable
                selected={values.target === target}
                onClick={() => onChange({ ...values, target })}
                className="text-center py-4"
              >
                <span className="text-sm font-medium">
                  {t.wizard.step2[target as keyof typeof t.wizard.step2]}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          {t.common.back}
        </Button>
        <Button onClick={handleNext} className="flex-1">
          {t.common.next}
        </Button>
      </div>
    </div>
  );
}
