"use client";

import * as React from "react";
import { Navbar } from "@/components/krili/navbar";
import { Footer } from "@/components/krili/footer";
import { useLanguage } from "@/lib/hooks/use-language";
import { CATEGORY_IMAGES } from "@/lib/data";

const PANEL_CATEGORIES = ["photography", "tools", "events"] as const;

/**
 * Shared two-column shell for authentication pages.
 * Left: branded visual panel (desktop only). Right: the form.
 */
export function AuthLayout({ children }: { children: React.ReactNode }) {
  const { tx } = useLanguage();

  return (
    <div className="min-h-full flex flex-col bg-background">
      <Navbar />
      <div className="flex-1 grid lg:grid-cols-[1.05fr_1fr]">
        {/* Brand panel */}
        <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[image:var(--krili-grad-brand)] p-12 xl:p-16 text-white">
          <div className="w-fit rounded-2xl bg-surface p-3 shadow-lg">
            <img
              src="/brand/krili-logo.jpg"
              alt="Krili"
              className="h-10 w-auto"
            />
          </div>

          <div className="max-w-md">
            <h2 className="text-display-lg font-semibold leading-tight mb-4">
              {tx("footer.tagline")}
            </h2>
            <p className="text-white/80 text-body-large leading-relaxed">
              {tx("hero.subhead")}
            </p>
          </div>

          <div className="flex gap-3">
            {PANEL_CATEGORIES.map((slug) => (
              <img
                key={slug}
                src={CATEGORY_IMAGES[slug]}
                alt=""
                className="h-28 flex-1 rounded-xl object-cover border border-white/20"
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        </div>

        {/* Form panel */}
        <div className="flex items-center justify-center px-4 py-12 sm:px-8">
          <div className="w-full max-w-md">
            <img
              src="/brand/krili-logo.jpg"
              alt="Krili"
              className="h-9 w-auto mx-auto mb-8 lg:hidden"
            />
            {children}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
