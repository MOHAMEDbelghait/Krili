"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/hooks/use-language";
import type { Listing } from "@/lib/supabase/queries";
import { formatPriceFull } from "@/lib/format";

export interface ListingCardProps {
  listing: Listing;
  className?: string;
}

export function ListingCard({ listing, className }: ListingCardProps) {
  const { tx, locale } = useLanguage();
  const image = listing.imageUrl;

  return (
    <Link
      href={`/explore/${listing.id}`}
      className={cn(
        "group relative flex flex-col rounded-xl border border-border bg-surface overflow-hidden transition-shadow hover:shadow-card-hover",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-soft">
        {image ? (
          <img
            src={image}
            alt={listing.title}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-text-muted">
            <MapPin className="h-8 w-8" />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-baseline gap-2">
          <h3 className="text-[16px] leading-[1.4] font-semibold text-text-primary group-hover:text-primary transition-colors line-clamp-1">
            {listing.title}
          </h3>
        </div>

        <div className="flex items-center gap-1 text-caption text-text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1">{listing.city}</span>
        </div>

        <div className="mt-1 flex items-center">
          <div className="flex items-baseline gap-1">
            <span className="text-heading-3 font-semibold text-text-primary tabular-nums">
              {formatPriceFull(listing.pricePerDay, locale)}
            </span>
            <span className="text-caption text-text-muted">{tx("perDay")}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
