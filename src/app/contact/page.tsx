'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { translations } from '@/lib/i18n';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { Language } from '@/lib/types';
import { Logo } from '@/components/ui/Logo';
import Link from 'next/link';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [lang, setLang] = useState<Language>('pl');
  const t = translations[lang];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      <header style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <Logo size="md" />
          </Link>
          <LanguageToggle current={lang} onChange={setLang} />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
            {t.contact.title}
          </h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div>
            <div className="rounded-2xl p-8 shadow-md" style={{ backgroundColor: 'var(--color-surface)' }}>
              <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--color-text-primary)' }}>
                {t.contact.contactInfo}
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FFF4ED' }}>
                    <Mail className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div>
                    <p className="font-medium" style={{ color: 'var(--color-text-primary)' }}>{t.contact.emailLabel}</p>
                    <p style={{ color: 'var(--color-text-secondary)' }}>hello@postpilot.io</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FFF4ED' }}>
                    <Phone className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div>
                    <p className="font-medium" style={{ color: 'var(--color-text-primary)' }}>{t.contact.phone}</p>
                    <p style={{ color: 'var(--color-text-secondary)' }}>+48 123 456 789</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FFF4ED' }}>
                    <MapPin className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div>
                    <p className="font-medium" style={{ color: 'var(--color-text-primary)' }}>{t.contact.address}</p>
                    <p style={{ color: 'var(--color-text-secondary)' }}>
                      {lang === 'pl' ? 'Warszawa, Polska' : 'Warsaw, Poland'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl p-8 shadow-md" style={{ backgroundColor: 'var(--color-surface)' }}>
            {status === 'sent' ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center" style={{ backgroundColor: '#ECFDF5' }}>
                  <CheckCircle className="w-8 h-8" style={{ color: 'var(--color-success)' }} />
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-text-primary)' }}>
                  {t.contact.sent}
                </h3>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  {t.contact.emailSent}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                  label={t.contact.name}
                  placeholder={t.contact.namePlaceholder}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  type="email"
                  label={t.contact.email}
                  placeholder={t.contact.emailPlaceholder}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                <Input
                  label={t.contact.subject}
                  placeholder={t.contact.subjectPlaceholder}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
                <div className="space-y-2">
                  <label className="block text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                    {t.contact.message}
                  </label>
                  <textarea
                    className="w-full px-4 py-3 rounded-xl border bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                    style={{
                      color: 'var(--color-text-primary)',
                      borderColor: 'var(--color-border)',
                      minHeight: '150px',
                    }}
                    placeholder={t.contact.messagePlaceholder}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit" className="w-full gap-2" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    t.common.loading
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {t.contact.send}
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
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
