"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin } from "lucide-react";
import { Navbar } from "@/components/krili/navbar";
import { Footer } from "@/components/krili/footer";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/hooks/use-language";
import { useAuthUser } from "@/lib/hooks/use-auth-user";
import {
  fetchListingById,
  type Listing,
} from "@/lib/supabase/queries";
import { createRentalRequest } from "@/lib/supabase/mutations";
import { formatPriceFull } from "@/lib/format";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export default function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const { tx, isRTL, locale } = useLanguage();
  const router = useRouter();
  const { user: authUser } = useAuthUser();

  const [listing, setListing] = React.useState<Listing | null | undefined>(undefined);

  React.useEffect(() => {
    let cancelled = false;
    fetchListingById(id)
      .then((data) => {
        if (!cancelled) setListing(data);
      })
      .catch(() => {
        if (!cancelled) setListing(null);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const days =
    startDate && endDate
      ? Math.max(
          1,
          Math.ceil(
            (new Date(endDate).getTime() - new Date(startDate).getTime()) /
              (1000 * 60 * 60 * 24)
          ),
        )
      : 0;
  const estimatedTotal = days > 0 && listing ? days * listing.pricePerDay : 0;

  const isAvailable = listing?.status === "published";
  const canBook =
    !!listing && isAvailable && startDate && endDate && days > 0 && !!authUser;
  const hasPastDate =
    (startDate &&
      new Date(startDate) < new Date(new Date().setHours(0, 0, 0, 0))) ||
    (endDate &&
      new Date(endDate) < new Date(new Date().setHours(0, 0, 0, 0)));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser || !listing) {
      router.push(`/login?next=/explore/${id}`);
      return;
    }
    if (!startDate || !endDate) {
      toast(tx("listing.selectBothDates"));
      return;
    }
    if (hasPastDate) {
      toast(tx("listing.futureDates"));
      return;
    }
    if (days <= 0) {
      toast(tx("listing.endAfterStart"));
      return;
    }
    if (!isAvailable) {
      toast(tx("listing.notAvailable"));
      return;
    }
    // Owners cannot request their own listing (also enforced by RLS/trigger).
    if (listing.ownerId === authUser.id) {
      toast(tx("listing.cannotRentOwn"));
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await createRentalRequest({
        listingId: listing.id,
        startDate,
        endDate,
        pricePerDay: listing.pricePerDay,
        totalPrice: estimatedTotal,
      });
      if (error) {
        toast(error.message || tx("listing.requestFailed"));
        return;
      }
      toast(tx("requestConfirmed"));
      router.push("/my-rentals");
    } catch {
      toast(tx("listing.requestFailed"));
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (listing === undefined) {
    return (
      <div className="min-h-full flex flex-col bg-background">
        <Navbar />
        <section className="px-4 py-16 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Card className="p-12 text-center">
              <p className="text-text-secondary text-sm">{tx("loading")}</p>
            </Card>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  // Not found state - rendered after hooks
  if (!listing) {
    return (
      <div className="min-h-full flex flex-col bg-background">
        <Navbar />
        <section className="px-4 py-16 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Card className="p-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-text-muted mx-auto mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h1 className="text-heading-1 font-semibold text-text-primary mb-2">
                {tx("listing.notFound")}
              </h1>
              <p className="text-text-secondary text-sm mb-6">
                {tx("listing.notFoundDescription")}
              </p>
              <Button onClick={() => router.push("/explore")}>
                {tx("back")}
              </Button>
            </Card>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const owner = listing.owner;
  const image = listing.imageUrl;

  return (
    <div className="min-h-full flex flex-col bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <section className="px-4 py-3 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-caption text-text-muted" aria-label="Breadcrumb">
            <Link
              href="/"
              className="hover:text-primary transition-colors"
            >
              {tx("nav.home")}
            </Link>
            <span className="mx-1">/</span>
            <Link
              href="/explore"
              className="hover:text-primary transition-colors"
            >
              {tx("nav.explore")}
            </Link>
            <span className="mx-1">/</span>
            <span className="text-text-primary">{listing.title}</span>
          </nav>
        </div>
      </section>

      <section className="px-4 pb-16 lg:px-8 flex-1">
        <div className="max-w-7xl mx-auto">
          <div
            className={cn(
              "grid grid-cols-1 lg:grid-cols-12 gap-8",
              isRTL ? "rtl" : ""
            )}
          >
            {/* Left column: Image + details */}
            <div className="lg:col-span-8 space-y-6">
              {/* Image */}
              <div className="relative aspect-[4/3] rounded-xl border border-border bg-surface-soft overflow-hidden">
                {image ? (
                  <img
                    src={image}
                    alt={listing.title}
                    className="h-full w-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-text-muted">
                    <MapPin className="h-10 w-10" />
                  </div>
                )}
                {!isAvailable && (
                  <span className="absolute top-3 end-3 z-10 rounded-sm bg-error px-2 py-1 text-[11px] font-semibold text-white">
                    {tx("rejected")}
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <h1 className="text-heading-1 font-semibold text-text-primary mb-1">
                    {listing.title}
                  </h1>
                  <div className="flex items-center gap-2 text-caption text-text-muted">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{listing.city}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-caption text-text-muted">
                  <Separator className="h-4 w-[1px] bg-border-soft mx-1" />
                  <span className="tabular-nums font-semibold text-text-primary">
                    {formatPriceFull(listing.pricePerDay, locale)} {tx("perDay")}
                  </span>
                </div>

                <div className="pt-4 border-t border-border-soft">
                  <h3 className="text-heading-3 font-semibold text-text-primary mb-3">
                    {tx("description")}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {listing.description}
                  </p>
                </div>

                {owner && (
                  <div className="pt-4 border-t border-border-soft">
                    <h3 className="text-heading-3 font-semibold text-text-primary mb-3">
                      {tx("owner")}
                    </h3>
                    <div className="flex items-start gap-4">
                      <Avatar
                        src={owner.avatarUrl}
                        alt={owner.name}
                        fallback={owner.name.charAt(0).toUpperCase() || "?"}
                        size="lg"
                      />
                      <div className="flex-1">
                        <div className="font-semibold text-text-primary">
                          {owner.name || tx("owner")}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right column: Rental request panel */}
            <div className="lg:col-span-4">
              <Card className="p-6 sticky top-24">
                <h2 className="text-heading-3 font-semibold text-text-primary mb-4">
                  {tx("listing.requestRental")}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="start-date" className="text-label font-semibold text-text-primary block mb-1">
                      {tx("startDate")}
                    </label>
                    <Input
                      id="start-date"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      disabled={!isAvailable}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="end-date" className="text-label font-semibold text-text-primary block mb-1">
                      {tx("endDate")}
                    </label>
                    <Input
                      id="end-date"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      min={startDate || new Date().toISOString().split("T")[0]}
                      disabled={!isAvailable || !startDate}
                    />
                  </div>

                  {hasPastDate && (
                    <div className="flex items-center gap-2 text-xs text-error bg-error-soft/50 rounded px-3 py-2">
                      {tx("listing.selectDates")}
                    </div>
                  )}

                  <div className="space-y-2 pt-4 border-t border-border-soft">
                    <div className="flex items-center justify-between text-caption text-text-muted">
                      <span>{tx("rentalDuration")}</span>
                      <span className="text-text-primary font-semibold tabular-nums">
                        {days} {days === 1 ? tx("common.night") : tx("common.nights")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-caption text-text-muted">
                      <span>{tx("estimatedPrice")}</span>
                      <span className="text-text-primary font-semibold tabular-nums">
                        {formatPriceFull(estimatedTotal, locale)}
                      </span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    className="w-full"
                    disabled={
                      !canBook || submitting || !isAvailable || hasPastDate || days <= 0
                    }
                  >
                    {submitting
                      ? tx("common.applying")
                      : canBook
                        ? tx("listing.requestRental")
                        : !authUser
                          ? tx("common.signInToContinue")
                          : !isAvailable
                            ? tx("rejected")
                            : tx("listing.selectDates")}
                  </Button>

                  {!authUser && (
                    <p className="text-caption text-text-muted text-center mt-3">
                      {tx("auth.demoHint")}
                    </p>
                  )}

                  {!isAvailable && (
                    <p className="text-caption text-error text-center mt-3">
                      {tx("rejected")}
                    </p>
                  )}
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
