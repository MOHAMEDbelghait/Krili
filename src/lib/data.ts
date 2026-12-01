/**
 * Krili — static presentation data.
 * Live data (listings, categories, requests) comes from Supabase via
 * src/lib/supabase/queries.ts. This file only keeps UI constants that
 * have no database equivalent: localized category labels/icons.
 */

import type { Locale } from "./i18n";

export interface CategoryPresentation {
  slug: string;
  label: Record<Locale, string>;
  icon: string;
}

export const CATEGORY_PRESENTATION: CategoryPresentation[] = [
  {
    slug: "photography",
    label: {
      en: "Photography equipment",
      fr: "Matériel photographique",
      ar: "معدات التصوير",
    },
    icon: "camera",
  },
  {
    slug: "tools",
    label: {
      en: "Everyday tools & equipment",
      fr: "Outils et équipement quotidiens",
      ar: "أدوات ومعدات يومية",
    },
    icon: "wrench",
  },
  {
    slug: "events",
    label: {
      en: "Event equipment",
      fr: "Matériel événementiel",
      ar: "معدات الفعاليات",
    },
    icon: "speaker",
  },
  {
    slug: "camping",
    label: {
      en: "Camping & outdoor",
      fr: "Camping et plein air",
      ar: "التخييم والهواء الطلق",
    },
    icon: "tent",
  },
  {
    slug: "sports",
    label: {
      en: "Sports & leisure",
      fr: "Sports et loisirs",
      ar: "الرياضة والترفيه",
    },
    icon: "bike",
  },
  {
    slug: "electronics",
    label: {
      en: "Electronics",
      fr: "Électronique",
      ar: "الإلكترونيات",
    },
    icon: "laptop",
  },
  {
    slug: "music",
    label: {
      en: "Musical instruments",
      fr: "Instruments de musique",
      ar: "الآلات الموسيقية",
    },
    icon: "guitar",
  },
  {
    slug: "party",
    label: {
      en: "Party supplies",
      fr: "Articles de fête",
      ar: "لومسات الحفلات",
    },
    icon: "party-popper",
  },
];

export function getCategoryPresentation(slug: string): CategoryPresentation | undefined {
  return CATEGORY_PRESENTATION.find((c) => c.slug === slug);
}

/** Representative photos per category slug, used where a category-level image is needed. */
export const CATEGORY_IMAGES: Record<string, string> = {
  photography: "https://images.unsplash.com/photo-1516035069371-29a1b2440332?w=800&q=80",
  tools: "https://images.unsplash.com/photo-1585028036833-23b3977127bf?w=800&q=80",
  events: "https://images.unsplash.com/photo-1545140185-a42e606f3e6f?w=800&q=80",
};
