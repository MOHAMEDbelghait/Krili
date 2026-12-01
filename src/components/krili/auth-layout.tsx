"use client";

import Link from "next/link";
import Image from "next/image";
import * as React from "react";
import { ChevronDown, Gift, Globe, HandCoins, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/hooks/use-language";
import { formatPriceFull } from "@/lib/format";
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

/** Demo images used in the brand panel decorative card cluster. */
const DEMO_IMAGES = [
  { price: 6000, src: "https://images.unsplash.com/photo-1516035069371-29a1b2440332?w=400&q=80" },
  { price: 4000, src: "https://images.unsplash.com/photo-1585028036833-23b3977127bf?w=400&q=80" },
  { price: 2500, src: "https://images.unsplash.com/photo-1545140185-a42e606f3e6f?w=400&q=80" },
] as const;

/**
 * Shared two-column shell for authentication pages.
 *
 * Desktop (lg+): 50/50 grid — brand panel + form panel, both vertically
 * centered with identical vertical padding so their top/bottom edges align.
 * Mobile (<lg): brand panel hidden; the form is the first thing the user sees.
 * RTL: brand panel switches to the right side via logical properties.
 *
 * Only the form content differs between pages — passed in as `children`.
 * The header (logo + language switcher) and footer (copyright, Terms,
 * Privacy) are shared and minimal.
 */
export function AuthLayout({ children }: { children: React.ReactNode }) {
  const { tx, isRTL } = useLanguage();

  return (
    <div className="min-h-[calc(100vh-110px)] flex flex-col bg-background">
      {/* Minimal header: same height as the main navbar, logo + language switcher only */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="max-w-7xl mx-auto px-4 py-3 lg:px-8 lg:py-4">
          <div className="flex items-center justify-between">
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
              "grid w-full grid-cols-1 lg:grid-cols-2 items-center py-12 lg:py-16 h-full " +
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
          "hidden lg:flex flex-col justify-between overflow-hidden rounded-none bg-gradient-to-br from-forest-500 via-emerald-500 to-emerald-600 text-white relative p-10 lg:px-14 h-full",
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

      {/* Card cluster at the bottom — hidden below xl, mirrored in RTL */}
      <div className="relative h-44 w-full mt-8 rtl:-scale-x-100">
        {DEMO_IMAGES.map((img, i) => {
          const rotations = ["-3deg", "2deg", "-2deg"];
          const positions = ["left-0 bottom-0", "right-0 bottom-2", "left-10 bottom-6"] as const;
          const sizes = ["w-44 h-44", "w-40 h-40", "w-42 h-42"] as const;
          return (
            <div
              key={img.price}
              className={cn(
                "absolute rounded-2xl shadow-xl border-4 border-white/90",
                positions[i],
                sizes[i],
                `rotate-[${rotations[i]}]`
              )}
              style={{ zIndex: 3 - i }}
            >
              <Image
                fill
                src={img.src}
                alt={tx("hero.visualAlt")}
                className="rounded-2xl object-cover"
                sizes="(max-width: 1024px) 200px, 150px"
                priority={i === 0}
                onError={() => {}}
              />
              {/* Orange price chip */}
              <div
                className={cn(
                  "absolute bottom-2 end-2 rtl:start-2 rtl:end-auto z-10",
                  "bg-orange text-orange-text text-[10px] font-semibold px-2 py-0.5 rounded"
                )}
              >
                <span className="rtl:scale-x-[-1]">
                  {formatPriceFull(img.price, "en")}{" "}
                  {tx("perDay")}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
