"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Banknote,
  MapPin,
  Tag,
  Search,
  Calendar,
  PartyPopper,
  Wrench,
  Camera,
  HandCoins,
  Tent,
  Bike,
  Laptop,
  Guitar,
  Speaker,
} from "lucide-react";
import { Navbar } from "@/components/krili/navbar";
import { Footer } from "@/components/krili/footer";
import { SearchBar } from "@/components/krili/search-bar";
import { ListingCard } from "@/components/krili/listing-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/krili/container";
import { cn } from "@/lib/utils";
import {
  fetchPublishedListings,
  fetchCategories,
  type Listing,
  type Category,
} from "@/lib/supabase/queries";
import { useLanguage } from "@/lib/hooks/use-language";
import type { TranslationKey } from "@/lib/i18n";
import { CATEGORY_PRESENTATION } from "@/lib/data";
import { formatPriceFull } from "@/lib/format";

const HERO_IMAGES: {
  src: string;
  altKey: TranslationKey;
  objectPosition: string;
  priority?: boolean;
}[] = [
  { src: "/images/hero/hero-1.svg", altKey: "hero.visualAlt", objectPosition: "center", priority: true },
  { src: "/images/hero/hero-2.svg", altKey: "hero.visualAlt", objectPosition: "center" },
  { src: "/images/hero/hero-3.svg", altKey: "hero.visualAlt", objectPosition: "center" },
  { src: "/images/hero/hero-4.svg", altKey: "hero.visualAlt", objectPosition: "center" },
];

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  camera: Camera,
  wrench: Wrench,
  speaker: Speaker,
  tent: Tent,
  bike: Bike,
  laptop: Laptop,
  guitar: Guitar,
  "party-popper": PartyPopper,
};

const TRUST_CUES: {
  icon: React.ComponentType<{ className?: string }>;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    icon: Tag,
    titleKey: "hero.trust1.title",
    descKey: "hero.trust1.desc",
  },
  {
    icon: Banknote,
    titleKey: "hero.trust2.title",
    descKey: "hero.trust2.desc",
  },
  {
    icon: MapPin,
    titleKey: "hero.trust3.title",
    descKey: "hero.trust3.desc",
  },
];

const HOW_IT_WORKS: {
  titleKey: TranslationKey;
  descKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    titleKey: "howItWorks.step1.title",
    descKey: "howItWorks.step1.description",
    icon: Search,
  },
  {
    titleKey: "howItWorks.step2.title",
    descKey: "howItWorks.step2.description",
    icon: Calendar,
  },
  {
    titleKey: "howItWorks.step3.title",
    descKey: "howItWorks.step3.description",
    icon: HandCoins,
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

/**
 * Hero image card with a graceful fallback. Renders the given image via
 * next/image; if no image is provided or it fails to load, a branded
 * placeholder is shown so there are never broken image boxes.
 */
function HeroCard({
  image,
  alt,
  priority = false,
  objectPosition = "center",
}: {
  image: string;
  alt: string;
  priority?: boolean;
  objectPosition?: string;
}) {
  const [error, setError] = React.useState(false);
  const showImage = !error;
  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl border border-border bg-surface">
      {showImage ? (
        <Image
          fill
          src={image}
          alt={alt}
          className={cn("object-cover", objectPosition && `object-${objectPosition}`)}
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={priority}
          onError={() => setError(true)}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-text-muted">
          <MapPin className="h-10 w-10" />
        </div>
      )}
    </div>
  );
}

/**
 * Loading skeleton for a listing card, shown while listings are fetched
 * client-side. Respects prefers-reduced-motion (no pulsing animation then).
 */
function ListingSkeleton() {
  return (
    <Link href="/explore" className="flex flex-col rounded-2xl border border-border bg-surface overflow-hidden">
      <div className="aspect-[4/3] bg-surface-soft" />
      <div className="p-4 flex flex-col gap-3">
        <div className="h-5 bg-surface-muted rounded w-3/4" />
        <div className="h-4 bg-surface-muted rounded w-1/2" />
        <div className="h-5 bg-surface-muted rounded w-3/4 flex gap-1">
          <div className="h-4 bg-surface-muted rounded w-1/3" />
          <div className="h-4 bg-surface-muted rounded w-1/4" />
        </div>
      </div>
    </Link>
  );
}

export default function LandingPage() {
  const { tx, locale } = useLanguage();
  const [listings, setListings] = React.useState<Listing[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;
    let pending = 2;
    const finish = () => {
      if (!cancelled && --pending === 0) setLoading(false);
    };
    fetchPublishedListings()
      .then((data) => {
        if (!cancelled) setListings(data);
      })
      .catch(() => {})
      .finally(finish);
    fetchCategories()
      .then((data) => {
        if (!cancelled) setCategories(data);
      })
      .catch(() => {})
      .finally(finish);
    return () => {
      cancelled = true;
    };
  }, []);

  const featured = listings.slice(0, 4);

  /* Merge DB categories with static presentation so the category grid can
     show 6–8 icon tiles even when the catalog is small. */
  const dbSlugs = new Set(categories.map((c) => c.slug));
  const extra = CATEGORY_PRESENTATION.filter((c) => !dbSlugs.has(c.slug));
  const displayCategories = [...categories, ...extra].slice(0, 8);

  return (
    <div className="min-h-full flex flex-col bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-10 pb-6 lg:pt-16 lg:pb-8 bg-background">
        <Container>
          <div className="grid items-start gap-8 lg:gap-12 lg:grid-cols-[1.05fr_1fr]">
            <div className="flex flex-col gap-6">
              <h1 className="text-[44px] sm:text-[52px] lg:text-[68px] font-bold text-text-primary leading-[1.05] mb-2 text-start">
                {tx("hero.headline")} <span className="text-emerald">{tx("hero.highlight")}</span>
              </h1>
              <p className="text-lg sm:text-xl text-text-secondary leading-relaxed max-w-xl">
                {tx("hero.subhead")}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 w-full">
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

              {/* Trust cues */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                {TRUST_CUES.map((cue) => (
                  <div
                    key={cue.titleKey}
                    className="flex items-center gap-3 text-sm text-text-secondary min-w-0"
                  >
                    <cue.icon className="h-5 w-5 shrink-0 text-emerald" />
                    <div className="flex flex-col min-w-0">
                      <span className="font-semibold text-text-primary">
                        {tx(cue.titleKey)}
                      </span>
                      <span className="text-sm text-text-muted leading-tight line-clamp-2">
                        {tx(cue.descKey)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero visual: composition of rentable items in overlapping cards */}
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-lg bg-surface">
                <HeroCard image={HERO_IMAGES[0].src} alt={tx("hero.visualAlt")} priority objectPosition={HERO_IMAGES[0].objectPosition} />
                <div className="absolute -bottom-6 -start-4 z-0 w-[180px] h-[180px] rounded-2xl border-4 border-background shadow-card-hover">
                  <HeroCard image={HERO_IMAGES[1].src} alt={tx("hero.visualAlt")} objectPosition={HERO_IMAGES[1].objectPosition} />
                </div>
                <div className="absolute -bottom-4 -end-4 z-0 w-[150px] h-[150px] rounded-2xl border-4 border-background shadow-card-hover">
                  <HeroCard image={HERO_IMAGES[2].src} alt={tx("hero.visualAlt")} objectPosition={HERO_IMAGES[2].objectPosition} />
                </div>
              </div>
            </div>

            {/* Mobile hero visual: 2 images stacked */}
            <div className="lg:hidden grid grid-cols-2 gap-3">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-border shadow-lg bg-surface">
                <HeroCard image={HERO_IMAGES[0].src} alt={tx("hero.visualAlt")} priority objectPosition={HERO_IMAGES[0].objectPosition} />
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-border shadow-lg bg-surface">
                <HeroCard image={HERO_IMAGES[1].src} alt={tx("hero.visualAlt")} objectPosition={HERO_IMAGES[1].objectPosition} />
              </div>
            </div>
          </div>

          {/* Search bar elevated into the hero, overlapping bottom edge */}
          <div className="mt-6 lg:mt-8 relative z-20">
            <SearchBar
              className="shadow-xl rounded-2xl"
              onSearch={({ q, category, city }) => {
                const params = new URLSearchParams();
                if (q) params.set("q", q);
                if (category) params.set("category", category);
                if (city) params.set("city", city);
                window.location.href = `/explore?${params.toString()}`;
              }}
            />
          </div>
        </Container>
      </section>

      {/* Categories */}
      <section className="py-16 border-y border-border-soft bg-surface-soft">
        <Container>
          <div className="mb-10">
            <h2 className="text-heading-1 font-semibold text-text-primary mb-1">
              {tx("categories.title")}
            </h2>
            <p className="text-text-secondary text-sm">{tx("categories.subtitle")}</p>
          </div>

          {/* Merge DB categories with static presentation so we can show
              6–8 icon tiles even when the catalog is small. Counts are
              hidden because the demo catalog is small. */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {displayCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.icon] ?? Tag;
              return (
                <Link
                  key={cat.slug}
                  href={`/explore?category=${cat.slug}`}
                  className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-surface p-5 text-center transition-all duration-200 hover:border-emerald/50 hover:shadow-card-hover"
                >
                  <div className="flex items-center justify-center rounded-full bg-emerald-soft p-3 group-hover:bg-emerald transition-colors">
                    <Icon className={cn("h-6 w-6 text-emerald group-hover:text-white", "transition-colors")} />
                  </div>
                  <h3 className="text-heading-3 font-semibold text-text-primary leading-tight">
                    {cat.label[locale]}
                  </h3>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Featured listings */}
      <section className="py-16">
        <Container>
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
            {loading
              ? [1, 2, 3, 4].map((i) => <ListingSkeleton key={i} />)
              : featured.map((listing, i) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    featured={i < 2}
                  />
                ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="py-16 border-y border-border-soft bg-surface-soft">
        <Container>
          <div className="mb-12">
            <h2 className="text-heading-1 font-semibold text-text-primary mb-3">
              {tx("howItWorks.title")}
            </h2>
            <p className="text-text-secondary text-body-large max-w-2xl">
              {tx("howItWorks.subtitle")}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Desktop connector line between step cards */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border-soft rtl:left-auto rtl:right-1/2" />
            {HOW_IT_WORKS.map((step, i) => (
              <Card key={step.titleKey} className="p-6 relative z-10">
                <div className="flex items-center gap-3">
                  <span className="shrink-0 rounded-full bg-orange-soft px-3 py-1 text-[20px] font-bold tabular-nums text-orange-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex items-center justify-center rounded-full bg-emerald-soft p-1.5">
                    <step.icon className="h-5 w-5 text-emerald" />
                  </div>
                </div>
                <h3 className="text-heading-3 font-semibold text-text-primary mt-4 mb-2">
                  {tx(step.titleKey)}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {tx(step.descKey)}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Owner acquisition — dark forest CTA band */}
      <section className="bg-forest-500 text-white py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-8 lg:gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-heading-2 font-semibold text-white mb-3 leading-tight">
                {tx("owner.title")}
              </h2>
              <p className="text-white/70 text-body-large mb-8 leading-relaxed max-w-lg">
                {tx("owner.subhead")}
              </p>
              <Link href="/create-listing">
                <Button
                  size="lg"
                  className="w-full lg:w-auto bg-orange text-text-primary hover:bg-orange hover:opacity-90 shadow-sm"
                >
                  {tx("owner.cta")}
                </Button>
              </Link>
            </div>

            {/* Benefit mock-up card — HTML/CSS, no image dependency */}
            <div className="relative">
              <div className="relative rounded-2xl border border-white/20 bg-white/10 p-6 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2 mb-4">
                  <Banknote className="h-5 w-5 text-emerald" />
                  <span className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                    {tx("owner.mockCard.title")} <span className="text-orange">{`${formatPriceFull(12000, locale)}`}</span>
                  </span>
                  <span className="ml-auto text-xs sm:text-sm text-white/60 uppercase tracking-wider">
                    {tx("owner.mockCard.thisMonth")}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {[
                    { key: "owner.item1.label", amount: 6000 },
                    { key: "owner.item2.label", amount: 2400 },
                    { key: "owner.item3.label", amount: 2600 },
                    { key: "owner.item4.label", amount: 1000 },
                  ].map((item, i) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-3 px-3 py-1.5 rounded-lg text-xs sm:text-sm border border-white/10 bg-white/5"
                    >
                      <span className="flex items-center gap-2 text-white/90">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-orange/20 text-orange text-[10px] font-bold">
                          {i + 1}
                        </span>
                        {tx(item.key as TranslationKey)}
                      </span>
                      <span className="font-semibold text-orange tabular-nums">
                        {formatPriceFull(item.amount, locale)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-white/60 font-medium">{tx("owner.mockCard.total")}</span>
                  <span className="font-bold text-white tabular-nums">{formatPriceFull(12000, locale)}</span>
                </div>
              </div>
              {/* Subtle decorative shapes using brand colors */}
              <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-emerald/20 blur-[60px] pointer-events-none" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-orange/20 blur-[60px] pointer-events-none" />
            </div>
          </div>
        </Container>
      </section>

      {/* Trust */}
      <section className="py-16 border-y border-border-soft bg-surface-soft">
        <Container>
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
              <div key={item.titleKey} className="flex flex-col gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-soft shrink-0">
                  <item.icon className="h-6 w-6 text-emerald" />
                </div>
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
        </Container>
      </section>

      <Footer />
    </div>
  );
}
