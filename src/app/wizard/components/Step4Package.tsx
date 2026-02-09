'use client';

import { Button } from '@/components/ui/Button';
import { translations } from '@/lib/i18n';
import { Card } from '@/components/ui/Card';
import { Check } from 'lucide-react';
import { PackageTier } from '@/lib/types';

interface Step4PackageProps {
  t: typeof translations['pl'];
  selected: PackageTier | null;
  onSelect: (pkg: PackageTier) => void;
  onNext: () => void;
  onBack: () => void;
}

export function Step4Package({ t, selected, onSelect, onNext, onBack }: Step4PackageProps) {
  const packages = [
    {
      price: 169,
      title: t.wizard.step4.basic.title,
      description: t.wizard.step4.basic.description,
    },
    {
      price: 249,
      title: t.wizard.step4.standard.title,
      description: t.wizard.step4.standard.description,
    },
    {
      price: 499,
      title: t.wizard.step4.premium.title,
      description: t.wizard.step4.premium.description,
    },
  ];

  const handleNext = () => {
    // Skip payment for testing - always proceed to step 5
    onNext();

    // Commented out for testing without payments:
    // if (isDemo) {
    //   onNext();
    //   return;
    // }
    // if (selected) {
    //   try {
    //     const response = await fetch('/api/checkout', {
    //       method: 'POST',
    //       headers: { 'Content-Type': 'application/json' },
    //       body: JSON.stringify({ price: selected }),
    //     });
    //     const data = await response.json();
    //     if (data.url) {
    //       window.location.href = data.url;
    //     }
    //   } catch (error) {
    //     console.error('Checkout error:', error);
    //   }
    // }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
          {t.wizard.step4.title}
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>{t.wizard.step4.subtitle}</p>
        {/* Demo badge hidden for testing */}
        {/* {isDemo && ( */}
        {/*   <Badge style={{ backgroundColor: '#FFF4ED', color: 'var(--color-primary-dark)' }}> */}
        {/*     {t.common.demo} - {t.common.free} */}
        {/*   </Badge> */}
        {/* )} */}
      </div>

      <div className="space-y-4">
        {packages.map((pkg) => (
          <Card
            key={pkg.price}
            clickable
            selected={selected === pkg.price}
            onClick={() => onSelect(pkg.price as PackageTier)}
            className="flex items-center gap-4 py-5"
          >
            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                selected === pkg.price
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)]'
                  : 'border-[var(--color-border)]'
              }`}
            >
              {selected === pkg.price && <Check className="w-3 h-3 text-white" />}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg" style={{ color: 'var(--color-text-primary)' }}>
                  {pkg.title}
                </span>
                <span className="text-xl font-bold" style={{ color: 'var(--color-primary)' }}>
                  {pkg.price} PLN
                </span>
              </div>
              <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>
                {pkg.description}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          {t.common.back}
        </Button>
        <Button onClick={handleNext} disabled={!selected} className="flex-1">
          {t.common.next}
        </Button>
      </div>
    </div>
  );
}
