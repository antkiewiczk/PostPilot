'use client';

import { useState } from 'react';
import { translations } from '@/lib/i18n';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { Language } from '@/lib/types';
import { Logo } from '@/components/ui/Logo';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  const [lang, setLang] = useState<Language>('pl');
  const t = translations[lang];

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      <header style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo size="md" />
          </Link>
          <LanguageToggle current={lang} onChange={setLang} />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <Link href="/" className="inline-flex items-center gap-2 mb-8 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          <ArrowLeft className="w-4 h-4" />
          {lang === 'pl' ? 'Wróć do strony głównej' : 'Back to homepage'}
        </Link>

        <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--color-text-primary)' }}>
          {t.privacy.title}
        </h1>
        <p className="text-sm mb-12" style={{ color: 'var(--color-text-muted)' }}>
          {t.privacy.updated}
        </p>

        <div className="prose prose-lg max-w-none space-y-8">
          <p style={{ color: 'var(--color-text-secondary)' }}>
            {t.privacy.intro}
          </p>

          {Object.entries({
            section1: t.privacy.section1,
            section2: t.privacy.section2,
            section3: t.privacy.section3,
            section4: t.privacy.section4,
            section5: t.privacy.section5,
            section6: t.privacy.section6,
            section7: t.privacy.section7,
          }).map(([key, section]) => (
            <div key={key} className="rounded-xl p-6" style={{ backgroundColor: 'var(--color-surface)' }}>
              <h2 className="text-xl font-bold mb-3" style={{ color: 'var(--color-text-primary)' }}>
                {section.title}
              </h2>
              <p style={{ color: 'var(--color-text-secondary)' }}>
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t py-8" style={{ borderColor: 'var(--color-border)' }}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <Logo size="sm" showText className="justify-center mb-4" />
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            © 2025 PostPilot. {t.landing.footerLinks.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}
