"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { Search, Clock, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/krili/navbar";
import { Footer } from "@/components/krili/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/lib/hooks/use-language";
import {
  fetchMyRequests,
  type RentalRequestItem,
} from "@/lib/supabase/queries";
import { formatPriceFull, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | RentalRequestItem["status"];

const STATUS_BADGE_VARIANT: Record<RentalRequestItem["status"], "warning" | "success" | "error"> = {
  pending: "warning",
  accepted: "success",
  rejected: "error",
  completed: "success",
};

export default function MyRentalsPage() {
  const { tx, locale } = useLanguage();

  const [requests, setRequests] = React.useState<RentalRequestItem[] | null>(null);
  const [loadError, setLoadError] = React.useState(false);
  const [filter, setFilter] = useState<StatusFilter>("all");

  React.useEffect(() => {
    let cancelled = false;
    fetchMyRequests()
      .then((data) => {
        if (!cancelled) setRequests(data);
      })
      .catch(() => {
        if (!cancelled) {
          setRequests([]);
          setLoadError(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredRequests = React.useMemo(() => {
    const all = requests ?? [];
    if (filter === "all") return all;
    return all.filter((r) => r.status === filter);
  }, [requests, filter]);

  return (
    <div className="min-h-full flex flex-col bg-background">
      <Navbar />

      <section className="px-4 py-8 lg:px-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-heading-1 font-semibold text-text-primary mb-1">
                {tx("nav.myRentals")}
              </h1>
              <p className="text-text-secondary text-sm">
                {tx("dashboard.renter.welcome")}
              </p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/explore">
                <Search className="ms-2 h-4 w-4" />
                {tx("nav.explore")}
              </Link>
            </Button>
          </div>

          {/* Status filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {(["all", "pending", "accepted", "rejected", "completed"] as StatusFilter[]).map((key) => {
              const isActive = filter === key;
              return (
                <Button
                  key={key}
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(key)}
                  className={cn(
                    "whitespace-nowrap",
                    isActive
                      ? "bg-primary text-white border-primary"
                      : "border-border text-text-secondary hover:bg-surface-muted"
                  )}
                >
                  {key === "all" ? tx("common.all") : tx(key)}
                </Button>
              );
            })}
          </div>

          {/* Requests list */}
          {requests === null ? (
            <Card className="p-12 text-center">
              <p className="text-text-secondary text-sm">{tx("loading")}</p>
            </Card>
          ) : loadError ? (
            <Card className="p-12 text-center">
              <p className="text-text-secondary text-sm">{tx("error")}</p>
            </Card>
          ) : filteredRequests.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-text-muted mx-auto mb-4">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-heading-3 font-semibold text-text-primary mb-2">
                {tx("noRentals")}
              </h3>
              <p className="text-text-secondary text-sm max-w-xs mx-auto mb-6">
                {tx("noRentalsDescription")}
              </p>
              <Button asChild>
                <Link href="/explore">{tx("nav.explore")}</Link>
              </Button>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredRequests.map((request) => (
                <RequestRow key={request.id} request={request} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function RequestRow({ request }: { request: RentalRequestItem }) {
  const { tx, locale } = useLanguage();

  const statusLabel = tx(request.status);
  const badgeVariant = STATUS_BADGE_VARIANT[request.status];
  const listing = request.listing;
  const image = listing?.imageUrl;

  return (
    <Card className="group border border-border transition-shadow hover:shadow-card-hover">
      <Link
        href={`/my-rentals/${request.id}`}
        className="block"
      >
        <div className="p-4">
          <div className="flex items-start gap-4">
            {image ? (
              <div className="relative h-20 w-20 flex-shrink-0 rounded-lg border border-border bg-surface-soft overflow-hidden">
                <img
                  src={image}
                  alt={listing?.title ?? ""}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : (
              <div className="relative h-20 w-20 flex-shrink-0 rounded-lg border border-border bg-surface-soft flex items-center justify-center text-text-muted">
                <div className="text-[10px]">—</div>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-heading-3 font-semibold text-text-primary group-hover:text-primary transition-colors line-clamp-1">
                  {listing?.title ?? tx("common.listing")}
                </h3>
                <Badge variant={badgeVariant} className="text-[10px]">
                  {statusLabel}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-caption text-text-muted mb-2">
                {request.owner && (
                  <span>
                    {tx("owner")}: {request.owner.name}
                  </span>
                )}
                <Separator className="h-3 w-[1px] bg-border-soft mx-1" />
                <span className="tabular-nums">
                  {formatDate(request.startDate)} – {formatDate(request.endDate)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="text-heading-3 font-semibold text-text-primary tabular-nums">
                    {formatPriceFull(request.totalPrice, locale)}
                  </span>
                </div>
                <ChevronRight className="rtl-flip h-3.5 w-3.5 text-text-muted group-hover:text-primary transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </Card>
  );
}
