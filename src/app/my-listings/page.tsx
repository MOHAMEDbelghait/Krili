"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Package } from "lucide-react";
import { Navbar } from "@/components/krili/navbar";
import { Footer } from "@/components/krili/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/lib/hooks/use-language";
import {
  fetchMyListings,
  type Listing,
} from "@/lib/supabase/queries";
import { updateListingStatus } from "@/lib/supabase/mutations";
import { getCategoryPresentation } from "@/lib/data";
import { formatPriceFull } from "@/lib/format";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export default function MyListingsPage() {
  const { tx, locale } = useLanguage();
  const router = useRouter();

  const [listings, setListings] = React.useState<Listing[] | null>(null);
  const [loadError, setLoadError] = React.useState(false);
  const [updatingId, setUpdatingId] = React.useState<string | null>(null);

  const load = React.useCallback(() => {
    fetchMyListings()
      .then(setListings)
      .catch(() => {
        setListings([]);
        setLoadError(true);
      });
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const handleToggleStatus = async (listing: Listing) => {
    const next = listing.status === "published" ? "archived" : "published";
    setUpdatingId(listing.id);
    try {
      const { error } = await updateListingStatus(listing.id, next);
      if (error) {
        toast(error.message || tx("error"));
        return;
      }
      setListings((prev) =>
        prev?.map((l) => (l.id === listing.id ? { ...l, status: next } : l)) ??
        prev
      );
      toast(tx("common.listingUpdated"));
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="min-h-full flex flex-col bg-background">
      <Navbar />

      <section className="px-4 py-8 lg:px-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-heading-1 font-semibold text-text-primary mb-1">
                {tx("nav.myListings")}
              </h1>
              <p className="text-text-secondary text-sm">
                {tx("createListing.subhead")}
              </p>
            </div>
            <Button asChild>
              <Link href="/create-listing">
                <Plus className="me-2 h-4 w-4" />
                {tx("common.listAnItem")}
              </Link>
            </Button>
          </div>

          {listings === null ? (
            <Card className="p-12 text-center">
              <p className="text-text-secondary text-sm">{tx("loading")}</p>
            </Card>
          ) : loadError ? (
            <Card className="p-12 text-center">
              <p className="text-text-secondary text-sm">{tx("error")}</p>
            </Card>
          ) : listings.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-text-muted mx-auto mb-4">
                <Package className="h-6 w-6" />
              </div>
              <h3 className="text-heading-3 font-semibold text-text-primary mb-2">
                {tx("common.noListings")}
              </h3>
              <p className="text-text-secondary text-sm max-w-xs mx-auto mb-6">
                {tx("common.noListingsDescription")}
              </p>
              <Button asChild>
                <Link href="/create-listing">{tx("common.listAnItem")}</Link>
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {listings.map((listing) => (
                <ListingManageCard
                  key={listing.id}
                  listing={listing}
                  categoryLabel={
                    getCategoryPresentation(listing.categoryId)?.label[locale] ??
                    listing.categoryId
                  }
                  updating={updatingId === listing.id}
                  onToggleStatus={() => handleToggleStatus(listing)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ListingManageCard({
  listing,
  categoryLabel,
  updating,
  onToggleStatus,
}: {
  listing: Listing;
  categoryLabel: string;
  updating: boolean;
  onToggleStatus: () => void;
}) {
  const { tx, locale: cardLocale } = useLanguage();
  const isPublished = listing.status === "published";

  return (
    <Card className="overflow-hidden border border-border">
      <Link href={`/explore/${listing.id}`} className="block">
        <div className="relative aspect-[4/3] bg-surface-soft overflow-hidden">
          {listing.imageUrl ? (
            <img
              src={listing.imageUrl}
              alt={listing.title}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center text-text-muted">
              <Package className="h-8 w-8" />
            </div>
          )}
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <Link
            href={`/explore/${listing.id}`}
            className="text-heading-3 font-semibold text-text-primary hover:text-primary transition-colors line-clamp-1"
          >
            {listing.title}
          </Link>
          <Badge
            variant={isPublished ? "success" : "warning"}
            className="text-[10px] shrink-0"
          >
            {isPublished ? tx("common.published") : tx("common.archived")}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-caption text-text-muted mb-3">
          <span className="line-clamp-1">{categoryLabel}</span>
          <Separator className="h-3 w-[1px] bg-border-soft" />
          <span className="line-clamp-1">{listing.city}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-heading-3 font-semibold text-text-primary tabular-nums">
            {formatPriceFull(listing.pricePerDay, cardLocale)}
            <span className="text-caption font-normal text-text-muted">
              {" "}
              {tx("perDay")}
            </span>
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={updating}
            onClick={onToggleStatus}
            className={cn(updating && "opacity-60")}
          >
            {updating
              ? tx("loading")
              : isPublished
                ? tx("common.archive")
                : tx("common.republish")}
          </Button>
        </div>
      </div>
    </Card>
  );
}
