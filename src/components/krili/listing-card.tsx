"use client";

import Link from "next/link";
import { MapPin, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/hooks/use-language";
import type { Listing } from "@/lib/supabase/queries";
import { formatPriceFull } from "@/lib/format";

/** Display-level title normalization: title-case Latin text, leave Arabic as-is. */
export function capitalizeTitle(title: string, locale: string): string {
  if (locale === "ar") return title;
  return title
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export interface ListingCardProps {
  listing: Listing;
  className?: string;
  isFavorite?: boolean;
}

export function ListingCard({
  listing,
  className,
  isFavorite = false,
}: ListingCardProps) {
  const { tx, locale } = useLanguage();
  const image = listing.imageUrl;
  const title = capitalizeTitle(listing.title, locale);

  return (
    <Link
      href={`/explore/${listing.id}`}
      className={cn(
        "group relative flex flex-col rounded-2xl border border-border bg-surface overflow-hidden transition-all duration-200 hover:shadow-card-hover hover:-translate-y-1",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-soft">
        {image ? (
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-text-muted">
            <MapPin className="h-10 w-10" />
          </div>
        )}

        {/* Corner action stack: heart on top, featured badge below. Flips in RTL via start-3/end-3. */}
        <div className="absolute top-3 z-20 w-full px-3 rtl:ps-3 rtl:pe-3">
          <button
            type="button"
            aria-label={
              isFavorite ? tx("common.saved") : tx("common.saveListing")
            }
            className={cn(
              "p-1.5 rounded-full bg-white/90 backdrop-blur shadow-sm transition-colors",
              isFavorite ? "text-emerald bg-emerald-soft" : "text-text-muted hover:text-text-primary hover:bg-surface-muted"
            )}
          >
            <Heart className="h-5 w-5" />
          </button>
          <span className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-orange/30 bg-orange-soft px-2 py-0.5 text-[10px] font-semibold text-orange-text shadow-sm">
            {tx("featured")}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-baseline gap-2">
          <h3
            className="text-heading-3 font-semibold text-text-primary leading-tight line-clamp-1 group-hover:text-primary transition-colors"
            title={title}
          >
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 text-caption text-text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1">{listing.city}</span>
        </div>

        <div className="mt-1 flex items-center">
          <div className="flex items-baseline gap-1">
            <span className="text-heading-3 font-semibold text-orange-text tabular-nums">
              {formatPriceFull(listing.pricePerDay, locale)}
            </span>
            <span className="text-caption text-text-muted">{tx("perDay")}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
