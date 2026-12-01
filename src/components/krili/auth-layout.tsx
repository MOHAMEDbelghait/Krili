"use client";

import Link from "next/link";
import * as React from "react";
import { HandCoins, Shield, TrendingUp } from "lucide-react";
import { useLanguage } from "@/lib/hooks/use-language";
import type { Locale, TranslationKey } from "@/lib/i18n";

const LANGUAGES: { code: Locale; native: string }[] = [
  { code: "en", native: "English" },
  { code: "fr", native: "Français" },
  { code: "ar", native: "العربية" },
];

function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  return (
    <select
      value={locale}
      onChange={(e) => setLocale(e.target.value as Locale)}
      className={React.useMemo(
        () =>
          "bg-surface border border-border rounded-md px-3 py-2 text-xs text-text-primary focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald transition-colors",
        []
      )}
      aria-label="Language"
    >
      {LANGUAGES.map((l) => (
        <option key={l.code} value={l.code}>{l.native}</option>
      ))}
    </select>
  );
}

/**
 * Shared two-column shell for authentication pages.
 *
 * Desktop: brand panel + form panel side by side, vertically centered,
 * fits one viewport without scrolling.
 * Mobile (<lg): brand panel hidden, form is the first thing the user sees.
 * RTL: brand panel switches to the right side automatically via logical
 * properties and flex-row-reverse.
 *
 * Only the form content differs between pages — passed in as `children`.
 * The header (logo + language switcher) and footer (copyright, Terms,
 * Privacy) are shared and minimal.
 */
export function AuthLayout({ children }: { children: React.ReactNode }) {
  const { tx, isRTL } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Minimal header: logo + language switcher only */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            <Link href="/" className="flex items-center">
              <img
                src="/brand/krili-logo.jpg"
                alt="Krili"
                className="h-9 w-auto"
              />
            </Link>
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 relative">
        {/* Split: brand panel + form panel */}
        <div
          className={React.useMemo(
            () =>
              "flex-1 flex lg:flex-row " + (isRTL ? "rtl:flex-row-reverse" : ""),
            [isRTL]
          )}
        >
          {/* Brand panel — desktop only, form is first on mobile */}
          <BrandPanel />

          {/* Form panel */}
          <div
            className={React.useMemo(
              () =>
                "flex-1 flex items-center justify-center px-4 py-6 " +
                (isRTL ? "rtl:ps-0 rtl:pe-6" : "ps-6 pe-0"),
              [isRTL]
            )}
          >
            <div className="w-full max-w-md lg:max-w-lg">
              {children}
            </div>
          </div>
        </div>
      </main>

      {/* Minimal footer: copyright, Terms, Privacy only */}
      <footer className="border-t border-border bg-surface pt-6 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center text-xs text-text-muted">
            <span>{tx("footer.rights")}</span>
            <nav className="flex gap-6 sm:gap-8">
              <Link
                href="/terms"
                className="text-text-secondary hover:text-emerald transition-colors"
              >
                {tx("footer.links.terms")}
              </Link>
              <Link
                href="/privacy"
                className="text-text-secondary hover:text-emerald transition-colors"
              >
                {tx("footer.links.privacy")}
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

/** Branded visual panel shown on desktop. Hidden on mobile (<lg). */
function BrandPanel() {
  const { tx } = useLanguage();

  return (
    <div
      className={React.useMemo(
        () =>
          "hidden lg:flex lg:w-2/5 flex-col justify-between overflow-hidden rounded-none bg-gradient-to-r from-forest-500 via-emerald-500 to-emerald-600 text-white relative p-10 lg:p-16",
        []
      )}
    >
      {/* Decorative shapes in brand colors */}
      <div className="absolute -top-16 -right-20 w-64 h-64 rounded-full bg-emerald-500/20 blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-16 -left-20 w-72 h-72 rounded-full bg-orange-500/20 blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-forest-500/30 blur-[60px] pointer-events-none" />

      <div className="z-10 relative max-w-md">
        <div className="flex items-center gap-2 mb-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            {tx("hero.headline")}
          </h2>
          <span className="text-orange">{tx("hero.highlight")}</span>
        </div>
        <p className="text-white/80 text-sm leading-relaxed mb-8">
          {tx("footer.tagline")}
        </p>

        <div className="space-y-5">
          {[
            {
              titleKey: "auth.benefit1.title" as TranslationKey,
              descKey: "auth.benefit1.desc" as TranslationKey,
              icon: Shield,
            },
            {
              titleKey: "auth.benefit2.title" as TranslationKey,
              descKey: "auth.benefit2.desc" as TranslationKey,
              icon: HandCoins,
            },
            {
              titleKey: "auth.benefit3.title" as TranslationKey,
              descKey: "auth.benefit3.desc" as TranslationKey,
              icon: TrendingUp,
            },
          ].map((b) => (
            <div key={b.titleKey} className="flex items-start gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500/20 shrink-0 mt-0.5">
                <b.icon className="h-4 w-4 text-emerald" />
              </div>
              <div className="min-w-0">
                <span className="font-semibold text-white leading-tight">
                  {tx(b.titleKey)}
                </span>
                <span className="text-white/70 text-sm leading-relaxed mt-0.5">
                  {tx(b.descKey)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
