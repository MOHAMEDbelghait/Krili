"use client";

import Link from "next/link";
import * as React from "react";
import { useLanguage } from "@/lib/hooks/use-language";
import type { Locale, TranslationKey } from "@/lib/i18n";
import {
  X,
  Share2,
} from "lucide-react";
import { Container } from "@/components/krili/container";

const FOOTER_LINKS: {
  label: TranslationKey;
  items: { key: TranslationKey; href: string }[];
}[] = [
  {
    label: "footer.links.renters",
    items: [
      { key: "nav.explore", href: "/explore" },
      { key: "nav.myRentals", href: "/my-rentals" },
    ],
  },
  {
    label: "footer.links.owners",
    items: [
      { key: "common.listAnItem", href: "/create-listing" },
      { key: "nav.myRentals", href: "/my-rentals" },
    ],
  },
  {
    label: "footer.contact",
    items: [
      { key: "footer.contact", href: "mailto:hello@krili.local" },
    ],
  },
  {
    label: "footer.legal",
    items: [
      { key: "footer.links.terms", href: "/terms" },
      { key: "footer.links.privacy", href: "/privacy" },
    ],
  },
];

const SOCIALS: {
  icon: React.ComponentType<{ className?: string }>;
  label: TranslationKey;
  href: string;
}[] = [
  { icon: Share2, label: "footer.social.facebook", href: "https://facebook.com/krili" },
  { icon: Share2, label: "footer.social.instagram", href: "https://instagram.com/krili" },
  { icon: X, label: "footer.social.x", href: "https://x.com/krili" },
  { icon: Share2, label: "footer.social.linkedIn", href: "https://linkedin.com/company/krili" },
];

const LANGUAGES: { code: Locale; native: string }[] = [
  { code: "en", native: "English" },
  { code: "fr", native: "Français" },
  { code: "ar", native: "العربية" },
];

export function Footer() {
  const { tx, locale, setLocale } = useLanguage();

  return (
    <footer className="border-t border-border bg-forest-500 text-white mt-auto">
      <Container>
        <div className="pt-10 pb-12 lg:pt-16 lg:pb-20">
          {/* Top: logo, tagline and language switcher */}
          <div className="flex flex-col lg:flex-row gap-8 justify-between items-start lg:items-center mb-12">
            <div className="flex flex-col gap-2">
              <Link href="/" className="flex items-center gap-2">
                {/* TODO: teammate is replacing krili-logo.jpg with an SVG light variant
                     for dark backgrounds. When the SVG lands, swap the img src and
                     remove this CSS-only fallback. */}
                <img
                  src="/brand/krili_logowhite.svg"
                  alt="Krili"
                  className="h-8 w-auto drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
                />
              </Link>
              <p className="text-white/70 text-sm leading-relaxed">
                {tx("footer.tagline")}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-white/60 uppercase tracking-wider">
                {tx("nav.language")}
              </span>
              <select
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="bg-forest-600 border border-white/20 rounded-md px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald transition-colors"
                aria-label={tx("common.selectLanguage")}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.native}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 mb-12">
            {FOOTER_LINKS.map((group) => (
              <div key={group.label} className="flex flex-col gap-2">
                <h3 className="text-label font-semibold text-white mb-1">
                  {tx(group.label)}
                </h3>
                {group.items.map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-emerald-200"
                  >
                    {tx(item.key)}
                  </Link>
                ))}
              </div>
            ))}
          </div>

          {/* Follow us + social icons */}
          <div className="flex flex-col lg:flex-row gap-6 lg:items-center justify-between border-t border-white/10 pt-8">
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/60 uppercase tracking-wider">
                {tx("footer.followUs")}
              </span>
              <div className="flex gap-3">
                {SOCIALS.filter((s) => s.href).map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white transition-colors hover:bg-emerald/20 hover:text-emerald-200"
                    aria-label={tx(social.label)}
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <p className="text-xs text-white/50 text-right lg:text-left">
              {tx("footer.rights")}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
