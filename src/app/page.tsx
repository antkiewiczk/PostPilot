"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { translations } from "@/lib/i18n";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { Language } from "@/lib/types";
import { Logo } from "@/components/ui/Logo";
import {
  ArrowRight,
  Check,
  MessageSquare,
  Calendar,
  Lightbulb,
  Sparkles,
  Star,
  Heart,
} from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  const [lang, setLang] = useState<Language>("pl");
  const t = translations[lang];

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <header style={{ backgroundColor: "var(--color-surface)" }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-4">
            <LanguageToggle current={lang} onChange={setLang} />
          </div>
        </div>
      </header>

      <main>
        <section className="max-w-6xl mx-auto px-6 py-20 text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{ backgroundColor: "#FFF4ED" }}
          >
            <Sparkles
              className="w-4 h-4"
              style={{ color: "var(--color-primary)" }}
            />
            <span
              className="text-sm font-medium"
              style={{ color: "var(--color-primary-dark)" }}
            >
              {t.landing.tagline}
            </span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
            style={{ color: "var(--color-text-primary)" }}
          >
            {t.landing.hero}
            <br />
            <span style={{ color: "var(--color-primary)" }}>
              {lang === "pl"
                ? "Dopasowane do Twojego biznesu."
                : "Tailored to your business."}
            </span>
          </h1>
          <p
            className="text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {t.landing.subhero}
          </p>
          <Link href="/wizard">
            <Button size="lg" className="gap-2 shadow-lg px-10">
              {t.landing.cta}
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <p
            className="text-sm mt-4"
            style={{ color: "var(--color-text-muted)" }}
          >
            {t.landing.quickInfo}
          </p>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-16">
          <h2
            className="text-2xl font-bold text-center mb-2"
            style={{ color: "var(--color-text-primary)" }}
          >
            {t.landing.benefits.title}
          </h2>
          <p
            className="text-center mb-12"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {t.landing.benefits.subtitle}
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div
              className="text-center p-8 rounded-2xl"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <div
                className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-md"
                style={{ backgroundColor: "#FFF4ED" }}
              >
                <MessageSquare
                  className="w-8 h-8"
                  style={{ color: "var(--color-primary)" }}
                />
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: "var(--color-text-primary)" }}
              >
                {t.landing.benefits.q1.title}
              </h3>
              <p style={{ color: "var(--color-text-secondary)" }}>
                {t.landing.benefits.q1.desc}
              </p>
            </div>
            <div
              className="text-center p-8 rounded-2xl"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <div
                className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-md"
                style={{ backgroundColor: "#FFF4ED" }}
              >
                <Lightbulb
                  className="w-8 h-8"
                  style={{ color: "var(--color-primary)" }}
                />
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: "var(--color-text-primary)" }}
              >
                {t.landing.benefits.q2.title}
              </h3>
              <p style={{ color: "var(--color-text-secondary)" }}>
                {t.landing.benefits.q2.desc}
              </p>
            </div>
            <div
              className="text-center p-8 rounded-2xl"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <div
                className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-md"
                style={{ backgroundColor: "#FFF4ED" }}
              >
                <Calendar
                  className="w-8 h-8"
                  style={{ color: "var(--color-primary)" }}
                />
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: "var(--color-text-primary)" }}
              >
                {t.landing.benefits.q3.title}
              </h3>
              <p style={{ color: "var(--color-text-secondary)" }}>
                {t.landing.benefits.q3.desc}
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-3xl font-bold mb-6"
                style={{ color: "var(--color-text-primary)" }}
              >
                {t.landing.howItWorks}
              </h2>
              <p
                className="text-lg mb-8"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {t.landing.howItWorksDesc}
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-white flex-shrink-0 shadow-lg"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    01
                  </div>
                  <div>
                    <h3
                      className="font-bold text-lg mb-1"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {t.landing.steps.survey.title}
                    </h3>
                    <p style={{ color: "var(--color-text-secondary)" }}>
                      {t.landing.steps.survey.desc}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-white flex-shrink-0 shadow-lg"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    02
                  </div>
                  <div>
                    <h3
                      className="font-bold text-lg mb-1"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {t.landing.steps.create.title}
                    </h3>
                    <p style={{ color: "var(--color-text-secondary)" }}>
                      {t.landing.steps.create.desc}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-white flex-shrink-0 shadow-lg"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    03
                  </div>
                  <div>
                    <h3
                      className="font-bold text-lg mb-1"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {t.landing.steps.result.title}
                    </h3>
                    <p style={{ color: "var(--color-text-secondary)" }}>
                      {t.landing.steps.result.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{
                backgroundColor: "var(--color-secondary)",
                height: "450px",
              }}
            >
              <svg
                viewBox="0 0 400 450"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 w-full h-full"
              >
                <rect width="400" height="450" fill="#264653" />
                <circle
                  cx="200"
                  cy="180"
                  r="120"
                  fill="#2A9D8F"
                  fillOpacity="0.2"
                />
                <circle
                  cx="200"
                  cy="180"
                  r="80"
                  fill="#2A9D8F"
                  fillOpacity="0.3"
                />
                <circle
                  cx="200"
                  cy="180"
                  r="40"
                  fill="#2A9D8F"
                  fillOpacity="0.5"
                />
                <rect
                  x="60"
                  y="280"
                  width="280"
                  height="150"
                  rx="16"
                  fill="white"
                  fillOpacity="0.1"
                />
                <circle cx="120" cy="220" r="35" fill="#E85D04" />
                <rect
                  x="170"
                  y="200"
                  width="130"
                  height="10"
                  rx="5"
                  fill="white"
                  fillOpacity="0.3"
                />
                <rect
                  x="170"
                  y="220"
                  width="100"
                  height="10"
                  rx="5"
                  fill="white"
                  fillOpacity="0.2"
                />
                <rect
                  x="170"
                  y="240"
                  width="110"
                  height="10"
                  rx="5"
                  fill="white"
                  fillOpacity="0.2"
                />
                <rect
                  x="80"
                  y="300"
                  width="240"
                  height="100"
                  rx="12"
                  fill="white"
                />
                <rect
                  x="95"
                  y="320"
                  width="80"
                  height="8"
                  rx="4"
                  fill="#E8E8EF"
                />
                <rect
                  x="95"
                  y="340"
                  width="210"
                  height="6"
                  rx="3"
                  fill="#E8E8EF"
                />
                <rect
                  x="95"
                  y="355"
                  width="180"
                  height="6"
                  rx="3"
                  fill="#E8E8EF"
                />
                <rect
                  x="95"
                  y="370"
                  width="140"
                  height="6"
                  rx="3"
                  fill="#E8E8EF"
                />
              </svg>
              <div className="absolute bottom-6 left-6 right-6">
                <div
                  className="rounded-xl p-4 shadow-xl"
                  style={{ backgroundColor: "var(--color-surface)" }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: "var(--color-primary)" }}
                    >
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p
                        className="font-semibold"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {t.landing.preview.title}
                      </p>
                      <p
                        className="text-sm"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        {t.landing.preview.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-16">
          <h2
            className="text-3xl font-bold text-center mb-4"
            style={{ color: "var(--color-text-primary)" }}
          >
            {t.landing.packagesTitle}
          </h2>
          <p
            className="text-center mb-12"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {t.landing.packagesDesc}
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div
              className="rounded-2xl p-8 relative shadow-md"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <div className="text-center mb-6">
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {t.landing.packages.basic.name}
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {t.landing.packages.basic.desc}
                </p>
              </div>
              <div className="text-center mb-6">
                <div
                  className="text-5xl font-bold"
                  style={{ color: "var(--color-primary)" }}
                >
                  169
                </div>
                <span style={{ color: "var(--color-text-muted)" }}>PLN</span>
              </div>
              <ul className="space-y-3 mb-8">
                {t.landing.packages.basic.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "#ECFDF5" }}
                    >
                      <Check
                        className="w-3 h-3"
                        style={{ color: "var(--color-success)" }}
                      />
                    </div>
                    <span style={{ color: "var(--color-text-secondary)" }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="rounded-2xl p-8 relative shadow-xl"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-medium shadow-md"
                style={{
                  backgroundColor: "var(--color-primary)",
                  color: "white",
                }}
              >
                {t.landing.packages.popularBadge}
              </div>
              <div className="text-center mb-6">
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {t.landing.packages.standard.name}
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {t.landing.packages.standard.desc}
                </p>
              </div>
              <div className="text-center mb-6">
                <div
                  className="text-5xl font-bold"
                  style={{ color: "var(--color-primary)" }}
                >
                  249
                </div>
                <span style={{ color: "var(--color-text-muted)" }}>PLN</span>
              </div>
              <ul className="space-y-3 mb-8">
                {t.landing.packages.standard.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "#ECFDF5" }}
                    >
                      <Check
                        className="w-3 h-3"
                        style={{ color: "var(--color-success)" }}
                      />
                    </div>
                    <span style={{ color: "var(--color-text-secondary)" }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="rounded-2xl p-8 relative shadow-md"
              style={{ backgroundColor: "var(--color-surface)" }}
            >
              <div className="text-center mb-6">
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {t.landing.packages.premium.name}
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {t.landing.packages.premium.desc}
                </p>
              </div>
              <div className="text-center mb-6">
                <div
                  className="text-5xl font-bold"
                  style={{ color: "var(--color-primary)" }}
                >
                  499
                </div>
                <span style={{ color: "var(--color-text-muted)" }}>PLN</span>
              </div>
              <ul className="space-y-3 mb-8">
                {t.landing.packages.premium.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "#ECFDF5" }}
                    >
                      <Check
                        className="w-3 h-3"
                        style={{ color: "var(--color-success)" }}
                      />
                    </div>
                    <span style={{ color: "var(--color-text-secondary)" }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-16">
          <h2
            className="text-3xl font-bold text-center mb-12"
            style={{ color: "var(--color-text-primary)" }}
          >
            {t.landing.testimonialsTitle}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {t.landing.testimonials.map((t, i) => (
              <div
                key={i}
                className="rounded-2xl p-8 shadow-md"
                style={{ backgroundColor: "var(--color-surface)" }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p
                  className="text-lg mb-6 italic"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  "{t.quote}"
                </p>
                <div>
                  <p
                    className="font-semibold"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {t.business}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-16">
          <div
            className="rounded-3xl p-12 text-center relative overflow-hidden"
            style={{ backgroundColor: "var(--color-secondary)" }}
          >
            <div className="absolute top-0 right-0 w-80 h-80 opacity-5">
              <svg viewBox="0 0 100 100" fill="white">
                <circle cx="50" cy="50" r="50" />
              </svg>
            </div>
            <div className="absolute bottom-0 left-0 w-60 h-60 opacity-5">
              <svg viewBox="0 0 100 100" fill="white">
                <rect x="20" y="20" width="60" height="60" rx="10" />
              </svg>
            </div>
            <div className="relative z-10">
              <Heart
                className="w-14 h-14 mx-auto mb-6"
                style={{ color: "var(--color-primary)" }}
              />
              <h2 className="text-3xl font-bold mb-4 text-white">
                {t.landing.ctaSection.title}
              </h2>
              <p className="text-lg mb-8 opacity-90 text-white max-w-xl mx-auto">
                {t.landing.ctaSection.subtitle}
              </p>
              <Link href="/wizard">
                <Button size="lg" variant="secondary" className="px-10">
                  {t.landing.cta}
                </Button>
              </Link>
              <p className="text-sm mt-4 opacity-70 text-white">
                {t.landing.ctaSection.footer}
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer
        className="border-t py-8"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="max-w-6xl mx-auto px-6 text-center">
          <Logo size="sm" showText className="justify-center mb-4" />
          <div className="flex justify-center gap-6 mb-4 text-sm">
            <Link href="/terms" style={{ color: "var(--color-text-muted)" }}>
              {t.landing.footerLinks.regulations}
            </Link>
            <Link href="/privacy" style={{ color: "var(--color-text-muted)" }}>
              {t.landing.footerLinks.privacy}
            </Link>
            <Link href="/contact" style={{ color: "var(--color-text-muted)" }}>
              {t.landing.footerLinks.contact}
            </Link>
          </div>
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            {t.landing.footerLinks.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}
