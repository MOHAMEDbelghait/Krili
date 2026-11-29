"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Banknote, MapPin, Tag } from "lucide-react";
import { Navbar } from "@/components/krili/navbar";
import { Footer } from "@/components/krili/footer";
import { SearchBar } from "@/components/krili/search-bar";
import { ListingCard } from "@/components/krili/listing-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  fetchPublishedListings,
  fetchCategories,
  type Listing,
  type Category,
} from "@/lib/supabase/queries";
import { useLanguage } from "@/lib/hooks/use-language";
import type { TranslationKey } from "@/lib/i18n";
import { CATEGORY_IMAGES } from "@/lib/data";

const HOW_IT_WORKS: { titleKey: TranslationKey; descKey: TranslationKey }[] = [
  {
    titleKey: "howItWorks.step1.title",
    descKey: "howItWorks.step1.description",
  },
  {
    titleKey: "howItWorks.step2.title",
    descKey: "howItWorks.step2.description",
  },
  {
    titleKey: "howItWorks.step3.title",
    descKey: "howItWorks.step3.description",
  },
];

const TRUST_ITEMS: {
  icon: React.ComponentType<{ className?: string }>;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    icon: Banknote,
    titleKey: "trust.item1.title",
    descKey: "trust.item1.description",
  },
  {
    icon: Tag,
    titleKey: "trust.item2.title",
    descKey: "trust.item2.description",
  },
  {
    icon: MapPin,
    titleKey: "trust.item3.title",
    descKey: "trust.item3.description",
  },
];

export default function LandingPage() {
  const { tx, locale } = useLanguage();
  const [listings, setListings] = React.useState<Listing[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);

  React.useEffect(() => {
    let cancelled = false;
    fetchPublishedListings()
      .then((data) => {
        if (!cancelled) setListings(data);
      })
      .catch(() => {});
    fetchCategories()
      .then((data) => {
        if (!cancelled) setCategories(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const featured = listings.slice(0, 4);
  const heroImages = featured
    .map((l) => l.imageUrl)
    .filter((url): url is string => Boolean(url));
  const heroMain = heroImages[0] ?? CATEGORY_IMAGES.photography;
  const heroAccent = heroImages[1] ?? CATEGORY_IMAGES.tools;

  return (
    <div className="min-h-full flex flex-col bg-background">
      <Navbar />

      {/* Hero */}
      <section className="px-4 py-14 lg:px-8 lg:py-20">
        <div className="max-w-7xl mx-auto grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h1 className="text-display-xl lg:text-display-lg font-semibold text-text-primary leading-[1.15] mb-5 text-start">
              {tx("hero.headline")}
            </h1>
            <p className="text-body-large text-text-secondary leading-relaxed mb-8 max-w-xl">
              {tx("hero.subhead")}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/explore">
                <Button size="lg" className="w-full sm:w-auto">
                  {tx("hero.primaryCTA")}{" "}
                  <ArrowRight className="rtl-flip ms-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/create-listing">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  {tx("hero.secondaryCTA")}
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero visual — real listings when available */}
          <div className="relative">
            <img
              src={heroMain}
              alt=""
              className="aspect-[4/3] w-full rounded-2xl border border-border object-cover shadow-lg"
              loading="eager"
              decoding="async"
            />
            <img
              src={heroAccent}
              alt=""
              className="absolute -bottom-6 -start-4 hidden w-2/5 aspect-square rounded-xl border-4 border-background object-cover shadow-card-hover sm:block"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="px-4 pb-16 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SearchBar onSearch={({ q, category, city }) => {
            const params = new URLSearchParams();
            if (q) params.set("q", q);
            if (category) params.set("category", category);
            if (city) params.set("city", city);
            window.location.href = `/explore?${params.toString()}`;
          }} />
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 border-y border-border-soft bg-surface-soft">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="mb-10">
            <h2 className="text-heading-1 font-semibold text-text-primary mb-1">
              {tx("categories.title")}
            </h2>
            <p className="text-text-secondary text-sm">{tx("categories.subtitle")}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => {
              const count = listings.filter((l) => l.categoryId === cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/explore?category=${cat.slug}`}
                  className="group rounded-xl border border-border bg-surface overflow-hidden transition-shadow hover:shadow-card-hover"
                >
                  <div className="aspect-[4/3] relative overflow-hidden bg-surface-soft">
                    <img
                      src={CATEGORY_IMAGES[cat.slug] ?? CATEGORY_IMAGES.events}
                      alt=""
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-heading-3 font-semibold text-text-primary">
                      {cat.label[locale] ?? cat.name}
                    </h3>
                    <p className="text-caption text-text-muted mt-1 tabular-nums">
                      {count > 0 ? `${count} ${tx("common.items")}` : "—"}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured listings */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-heading-1 font-semibold text-text-primary mb-1">
                {tx("featured.title")}
              </h2>
              <p className="text-text-secondary text-sm">{tx("featured.subtitle")}</p>
            </div>
            <Link
              href="/explore"
              className="shrink-0 text-sm font-semibold text-primary hover:underline"
            >
              {tx("common.viewAll")}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-surface-soft border-y border-border-soft">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="mb-12">
            <h2 className="text-heading-1 font-semibold text-text-primary mb-3">
              {tx("howItWorks.title")}
            </h2>
            <p className="text-text-secondary text-body-large max-w-2xl">
              {tx("howItWorks.subtitle")}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <Card key={step.titleKey} className="p-6">
                <span className="font-mono text-sm text-text-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-heading-3 font-semibold text-text-primary mt-3 mb-2">
                  {tx(step.titleKey)}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {tx(step.descKey)}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Owner acquisition */}
      <section className="py-16 px-4 lg:px-8">
        <div className="max-w-6xl mx-auto rounded-2xl border border-border bg-[image:var(--krili-grad-surface)] p-8 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-heading-2 font-semibold text-text-primary mb-3">
                {tx("owner.title")}
              </h2>
              <p className="text-text-secondary text-body-large mb-6 leading-relaxed">
                {tx("owner.subhead")}
              </p>
              <Link href="/create-listing">
                <Button size="lg">{tx("owner.cta")}</Button>
              </Link>
            </div>
            <img
              src="/brand/krili-banner.jpg"
              alt=""
              className="w-full rounded-xl object-cover border border-border"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-16 bg-surface-soft border-y border-border-soft">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="mb-12">
            <h2 className="text-heading-1 font-semibold text-text-primary mb-3">
              {tx("trust.title")}
            </h2>
            <p className="text-text-secondary text-body-large max-w-2xl">
              {tx("trust.subhead")}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TRUST_ITEMS.map((item) => (
              <div key={item.titleKey} className="flex gap-4">
                <item.icon className="h-5 w-5 mt-0.5 shrink-0 text-text-muted" />
                <div>
                  <h3 className="text-heading-3 font-semibold text-text-primary mb-1">
                    {tx(item.titleKey)}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {tx(item.descKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
