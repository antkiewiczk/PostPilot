'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { translations, type Translations } from '@/lib/i18n';
import { WizardState, Language, BusinessType, TargetAudience, PackageTier } from '@/lib/types';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { Step1Type } from './Step1Type';
import { Step2Details } from './Step2Details';
import { Step3Social } from './Step3Social';
import { Step4Package } from './Step4Package';
import { Step5Category } from './Step5Category';
import { Step6Results } from './Step6Results';

const INITIAL_STATE: WizardState = {
  step: 1,
  language: 'pl',
  businessType: null,
  location: '',
  pricingModel: '',
  target: 'normal',
  socialMedia: [],
  package: 169,
  categoryAnswers: {},
  paymentId: null,
  isDemo: false,
};

const TOTAL_STEPS = 6;

export default function WizardWrapper() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [state, setState] = useState<WizardState>(INITIAL_STATE);
  const [isLoading, setIsLoading] = useState(true);

  const t = translations[state.language] as typeof translations.pl;

  useEffect(() => {
    const saved = localStorage.getItem('postpilot_wizard_state');
    const demo = searchParams.get('demo');
    const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true' || demo === 'true';

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setState({ ...parsed, isDemo: isDemoMode });
      } catch {
        setState({ ...INITIAL_STATE, isDemo: isDemoMode });
      }
    } else {
      setState({ ...INITIAL_STATE, isDemo: isDemoMode });
    }

    const stepParam = searchParams.get('step');
    if (stepParam) {
      setState((s) => ({ ...s, step: parseInt(stepParam) }));
    }

    setIsLoading(false);
  }, [searchParams]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('postpilot_wizard_state', JSON.stringify(state));
    }
  }, [state, isLoading]);

  const updateState = (updates: Partial<WizardState>) => {
    setState((s) => ({ ...s, ...updates }));
  };

  const handleNext = () => {
    if (state.step < TOTAL_STEPS) {
      setState((s) => ({ ...s, step: s.step + 1 }));
    }
  };

  const handleBack = () => {
    if (state.step > 1) {
      setState((s) => ({ ...s, step: s.step - 1 }));
    }
  };

  const handleReset = () => {
    localStorage.removeItem('postpilot_wizard_state');
    setState(INITIAL_STATE);
    router.replace('/wizard', { scroll: false });
  };

  const handleLanguageChange = (lang: Language) => {
    updateState({ language: lang });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--color-background)' }}>
        <div className="animate-spin w-8 h-8 border-4 border-[var(--color-primary)] border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      <header
        className="border-b sticky top-0 z-10"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo size="md" />
          <LanguageToggle
            current={state.language}
            onChange={handleLanguageChange}
          />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        {state.step < 6 && (
          <ProgressBar current={state.step} total={TOTAL_STEPS} className="mb-8" />
        )}

        {state.step === 1 && (
          <Step1Type
            t={t}
            selected={state.businessType}
            onSelect={(type: BusinessType) => updateState({ businessType: type })}
            onNext={handleNext}
          />
        )}

        {state.step === 2 && (
          <Step2Details
            t={t}
            values={{
              location: state.location,
              pricingModel: state.pricingModel,
              target: state.target,
            }}
            onChange={(values) => updateState(values)}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {state.step === 3 && (
          <Step3Social
            t={t}
            selected={state.socialMedia}
            onChange={(socialMedia) => updateState({ socialMedia })}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {state.step === 4 && (
          <Step4Package
            t={t}
            selected={state.package}
            onSelect={(pkg: PackageTier) => updateState({ package: pkg })}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {state.step === 5 && (
          <Step5Category
            t={t}
            businessType={state.businessType}
            answers={state.categoryAnswers}
            onChange={(answers) => updateState({ categoryAnswers: answers })}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {state.step === 6 && (
          <Step6Results
            t={t}
            state={state}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}
