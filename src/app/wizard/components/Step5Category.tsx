'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { translations } from '@/lib/i18n';
import { Card } from '@/components/ui/Card';
import { BusinessType } from '@/lib/types';
import { categoryQuestions } from '@/config/categoryQuestions';
import { OpeningHours } from '@/components/ui/OpeningHours';

interface Step5CategoryProps {
  t: typeof translations['pl'];
  businessType: BusinessType | null;
  answers: Record<string, string | boolean | string[] | Record<string, { open: boolean; start: string; end: string }>>;
  onChange: (answers: Record<string, string | boolean | string[] | Record<string, { open: boolean; start: string; end: string }>>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function Step5Category({
  t,
  businessType,
  answers,
  onChange,
  onNext,
  onBack,
}: Step5CategoryProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const questions = businessType ? categoryQuestions[businessType] : [];

  const getLabel = (key: string): string => {
    if (!businessType) return key;
    const businessQuestions = t.wizard.step5[businessType];
    return (businessQuestions as Record<string, string>)[key] || key;
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    questions.forEach((q) => {
      if (q.required && q.type !== 'openingHours') {
        const value = answers[q.key];
        if (!value || (Array.isArray(value) && value.length === 0)) {
          newErrors[q.key] = t.common.required;
        }
      }
    });
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length > 0) {
      const firstErrorKey = Object.keys(newErrors)[0];
      const firstErrorElement = document.getElementById(`question-${firstErrorKey}`);
      if (firstErrorElement) {
        firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  if (!businessType || questions.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
          {t.wizard.step5.title}
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>{t.wizard.step5.subtitle}</p>
      </div>

      <div className="space-y-6 max-h-[55vh] overflow-y-auto px-2">
        {questions.map((question) => (
          <div key={question.key} id={`question-${question.key}`} className="space-y-3 px-2">
            {(question.type === 'text' || question.type === 'number') && (
              <Input
                type={question.type === 'number' ? 'number' : 'text'}
                label={getLabel(question.key)}
                placeholder={getLabel(question.key)}
                value={(answers[question.key] as string) || ''}
                onChange={(e) =>
                  onChange({ ...answers, [question.key]: e.target.value })
                }
                error={errors[question.key]}
              />
            )}

            {question.type === 'boolean' && (
              <div className="py-2">
                <Checkbox
                  id={question.key}
                  label={getLabel(question.key)}
                  checked={answers[question.key] as boolean || false}
                  onChange={(e) =>
                    onChange({ ...answers, [question.key]: e.target.checked })
                  }
                />
                {errors[question.key] && (
                  <p className="text-sm mt-1" style={{ color: '#DC2F02' }}>
                    {errors[question.key]}
                  </p>
                )}
              </div>
            )}

            {(question.type === 'select' || question.type === 'multi') && (
              <div className="space-y-2">
                <label
                  className="block text-sm font-medium"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {getLabel(question.key)}
                </label>
                {question.type === 'select' ? (
                  <select
                    value={(answers[question.key] as string) || ''}
                    onChange={(e) =>
                      onChange({ ...answers, [question.key]: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                    style={{
                      color: 'var(--color-text-primary)',
                      borderColor: errors[question.key] ? '#DC2F02' : 'var(--color-border)',
                    }}
                  >
                    <option value="">{t.common.selectPlaceholder}</option>
                    {question.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {question.options?.map((opt) => (
                      <Card
                        key={opt}
                        clickable
                        selected={((answers[question.key] as string[]) || []).includes(opt)}
                        onClick={() => {
                          const current = (answers[question.key] as string[]) || [];
                          const updated = current.includes(opt)
                            ? current.filter((v) => v !== opt)
                            : [...current, opt];
                          onChange({ ...answers, [question.key]: updated });
                        }}
                        className="py-3 px-4 text-sm"
                      >
                        {opt}
                      </Card>
                    ))}
                  </div>
                )}
                {errors[question.key] && (
                  <p className="text-sm" style={{ color: '#DC2F02' }}>
                    {errors[question.key]}
                  </p>
                )}
              </div>
            )}

            {question.type === 'openingHours' && (
              <OpeningHours
                label={getLabel(question.key)}
                value={(answers[question.key] as unknown as Record<string, { open: boolean; start: string; end: string }>) || {}}
                onChange={(value) => onChange({ ...answers, [question.key]: value })}
                error={errors[question.key]}
                isPolish={t.common.next === 'Dalej'}
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-3 pt-4">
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
