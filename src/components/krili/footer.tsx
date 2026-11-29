"use client";

import Link from "next/link";
import * as React from "react";
import { useLanguage } from "@/lib/hooks/use-language";
import type { TranslationKey } from "@/lib/i18n";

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
];

export function Footer() {
  const { tx } = useLanguage();

  return (
    <footer className="border-t border-border bg-surface mt-auto">
      <div className="px-4 py-8 lg:px-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 justify-between items-start lg:items-center mb-8">
          <Link href="/" className="flex items-center">
            <img
              src="/brand/krili-logo.jpg"
              alt="Krili"
              className="h-7 w-auto"
            />
          </Link>
          <p className="text-text-secondary text-sm max-w-[260px] leading-relaxed">
            {tx("footer.tagline")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 w-full max-w-3xl mb-8">
          {FOOTER_LINKS.map((group) => (
            <div key={group.label} className="flex flex-col gap-2">
              <h3 className="text-label font-semibold text-text-primary">
                {tx(group.label)}
              </h3>
              {group.items.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="text-sm text-text-secondary transition-colors hover:text-primary"
                >
                  {tx(item.key)}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="border-t border-border-soft pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted">
          <span>{tx("footer.rights")}</span>
        </div>
      </div>
    </footer>
  );
}
