"use client";

import Link from "next/link";
import * as React from "react";
import { ChevronDown, Gift, Globe, HandCoins, TrendingUp } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/hooks/use-language";
import type { Locale, TranslationKey } from "@/lib/i18n";

const LANGUAGES: { code: Locale; native: string }[] = [
  { code: "en", native: "English" },
  { code: "fr", native: "Français" },
  { code: "ar", native: "العربية" },
];

/** Globe-pill language switcher identical to the one used in the main navbar. */
function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          aria-label="Language"
          className="gap-1.5 px-3"
        >
          <Globe className="h-4 w-4 text-text-muted" />
          <span className="text-xs font-semibold uppercase">{locale}</span>
          <ChevronDown className="h-3.5 w-3.5 text-text-muted" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-36">
        <DropdownMenuRadioGroup value={locale} onValueChange={(v) => setLocale(v as Locale)}>
          {LANGUAGES.map((l) => (
            <DropdownMenuRadioItem key={l.code} value={l.code}>
              {l.native}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * Shared two-column shell for authentication pages.
 *
 * Desktop (lg+): 50/50 grid — brand panel + form panel, same height,
 * vertically aligned top/bottom edges, both using the same max-width
 * container as the header and footer.
 * Mobile (<lg): brand panel hidden; form is the first thing the user sees.
 * RTL: brand panel switches to the right side via logical properties.
 *
 * Only the form content differs between pages — passed in as `children`.
 * The header (logo + language switcher) and footer (copyright, Terms,
 * Privacy) are shared and minimal.
 */
export function AuthLayout({ children }: { children: React.ReactNode }) {
  const { tx, isRTL } = useLanguage();

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      {/* Minimal header: same height as the main navbar, logo + language switcher only */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            <Link href="/" className="flex items-center">
              <img src="/brand/krili-logo.jpg" alt="Krili" className="h-9 w-auto" />
            </Link>
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div
          className={React.useMemo(
            () =>
              "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 grid w-full grid-cols-1 lg:grid-cols-2 items-stretch h-full " +
              (isRTL ? "rtl:" : ""),
            [isRTL]
          )}
        >
          {/* Panel column — hidden below lg */}
          <div className="flex flex-col items-center justify-center h-full w-full">
            <div className="max-w-lg mx-auto px-10 lg:px-14">
              <BrandPanel />
            </div>
          </div>

          {/* Form column — horizontally centered, form first on mobile */}
          <div className="flex flex-col items-center justify-center h-full w-full">
            <div className="w-full max-w-md mx-auto">
              {children}
            </div>
          </div>
        </div>
      </main>

      {/* Minimal footer: copyright, Terms, Privacy only */}
      <footer className="border-t border-border bg-surface py-4 text-sm text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
            <span>{tx("footer.rights")}</span>
            <nav className="flex gap-6 sm:gap-8">
              <Link
                href="/terms"
                className="text-emerald-700 font-medium hover:underline"
              >
                {tx("footer.links.terms")}
              </Link>
              <Link
                href="/privacy"
                className="text-emerald-700 font-medium hover:underline"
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

/** Branded visual panel shown on desktop (lg+). Hidden below lg. */
function BrandPanel() {
  const { tx } = useLanguage();

  return (
    <div
      className={React.useMemo(
        () =>
          "hidden lg:flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-forest-500 via-emerald-500 to-emerald-600 text-white relative p-10 lg:px-14 h-full",
        []
      )}
    >
      {/* One subtle large decorative circle in a corner */}
      <div className="absolute top-[-8%] left-[-6%] w-[35%] h-[35%] rounded-full bg-white/5 blur-[112px] pointer-events-none" />

      <div className="z-10 relative flex flex-col justify-between h-full">
        {/* Headline — single element, highlight wraps naturally inline */}
        <h2
          className="text-3xl xl:text-4xl font-bold leading-tight text-white text-balance mb-6"
        >
          {tx("hero.headline")} <span className="text-orange">{tx("hero.highlight")}</span>
        </h2>

        {/* Benefit rows */}
        <div className="space-y-6 flex-grow">
          {[
            {
              titleKey: "auth.benefit1.title" as TranslationKey,
              descKey: "auth.benefit1.desc" as TranslationKey,
              icon: Gift,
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
            <div key={b.titleKey} className="flex gap-4">
              <div className="size-11 shrink-0 rounded-xl bg-white/15 text-white grid place-items-center">
                <b.icon className="h-5 w-5 text-white" />
              </div>
              <div className="min-w-0">
                <span className="block text-base font-semibold text-white">
                  {tx(b.titleKey)}
                </span>
                <span className="mt-1 block text-sm text-white/80 leading-relaxed text-pretty max-w-[30ch]">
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
