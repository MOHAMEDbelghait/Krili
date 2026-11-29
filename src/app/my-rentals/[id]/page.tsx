"use client";

import * as React from "react";
import Link from "next/link";
import {
  MapPin,
  ChevronLeft,
  Clock,
} from "lucide-react";
import { Navbar } from "@/components/krili/navbar";
import { Footer } from "@/components/krili/footer";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/lib/hooks/use-language";
import { useAuthUser } from "@/lib/hooks/use-auth-user";
import {
  fetchRequestById,
  type RentalRequestItem,
} from "@/lib/supabase/queries";
import { updateRequestStatus } from "@/lib/supabase/mutations";
import { formatPriceFull, formatDate } from "@/lib/format";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export default function RequestDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const { tx, isRTL, locale } = useLanguage();
  const { user: authUser } = useAuthUser();

  const [request, setRequest] = React.useState<RentalRequestItem | null | undefined>(undefined);
  const [updating, setUpdating] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    fetchRequestById(id)
      .then((data) => {
        if (!cancelled) setRequest(data);
      })
      .catch(() => {
        if (!cancelled) setRequest(null);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const statusLabelMap: Record<RentalRequestItem["status"], string> = {
    pending: tx("pending"),
    accepted: tx("accepted"),
    rejected: tx("rejected"),
    completed: tx("completed"),
  };

  const statusBadgeVariant: Record<RentalRequestItem["status"], "warning" | "success" | "error"> = {
    pending: "warning",
    accepted: "success",
    rejected: "error",
    completed: "success",
  };

  const handleStatusChange = async (status: RentalRequestItem["status"]) => {
    if (!request) return;
    setUpdating(true);
    try {
      const { error } = await updateRequestStatus(request.id, status);
      if (error) {
        toast(error.message || tx("error"));
        return;
      }
      setRequest({ ...request, status });
      toast(tx("success"));
    } finally {
      setUpdating(false);
    }
  };

  const shell = (children: React.ReactNode) => (
    <div className="min-h-full flex flex-col bg-background">
      <Navbar />
      {children}
      <Footer />
    </div>
  );

  if (request === undefined) {
    return shell(
      <section className="px-4 py-16 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Card className="p-12 text-center">
            <p className="text-text-secondary text-sm">{tx("loading")}</p>
          </Card>
        </div>
      </section>
    );
  }

  if (!request) {
    return shell(
      <section className="px-4 py-16 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Card className="p-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-text-muted mx-auto mb-4">
              <Clock className="h-6 w-6" />
            </div>
            <h1 className="text-heading-1 font-semibold text-text-primary mb-2">
              {tx("request.notFound")}
            </h1>
            <p className="text-text-secondary text-sm mb-6">
              {tx("request.notFoundDescription")}
            </p>
            <Button asChild>
              <Link href="/my-rentals">{tx("nav.myRentals")}</Link>
            </Button>
          </Card>
        </div>
      </section>
    );
  }

  const listing = request.listing;
  const image = listing?.imageUrl;
  const isOwner = !!authUser && !!listing && listing.ownerId === authUser.id;

  return shell(
    <section className="px-4 py-8 lg:px-8 lg:py-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between mb-8">
          <div>
            <Link
              href="/my-rentals"
              className="flex items-center gap-2 text-caption text-text-primary hover:text-primary transition-colors"
            >
              <ChevronLeft className="rtl-flip h-3.5 w-3.5" />
              {tx("back")}
            </Link>
            <h1 className="text-heading-1 font-semibold text-text-primary mb-2">
              {tx("requestDetails")}
            </h1>
          </div>
        </div>

        <div
          className={cn(
            "grid grid-cols-1 lg:grid-cols-12 gap-8",
            isRTL ? "rtl" : ""
          )}
        >
          {/* Left: Listing info */}
          <div className="lg:col-span-8 space-y-6">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="relative h-32 w-32 flex-shrink-0 rounded-lg border border-border bg-surface-soft overflow-hidden">
                  {image ? (
                    <img
                      src={image}
                      alt={listing?.title ?? ""}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-text-muted">
                      <div className="text-[10px]">—</div>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h2 className="text-heading-2 font-semibold text-text-primary mb-1">
                    {listing?.title ?? tx("common.listing")}
                  </h2>
                  <div className="flex items-center gap-1 text-caption text-text-muted mb-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{listing?.city ?? "—"}</span>
                  </div>
                  <div className="flex items-center gap-4 text-caption text-text-muted">
                    <Separator className="h-4 w-[1px] bg-border-soft mx-1" />
                    <span className="tabular-nums font-semibold text-text-primary">
                      {formatPriceFull(listing?.pricePerDay ?? 0, locale)} {tx("perDay")}
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-heading-3 font-semibold text-text-primary mb-4">
                {tx("rentalDates")}
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-surface-muted">
                  <span className="text-text-muted">{tx("startDate")}</span>
                  <span className="text-text-primary font-semibold tabular-nums">
                    {formatDate(request.startDate)}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-surface-muted">
                  <span className="text-text-muted">{tx("endDate")}</span>
                  <span className="text-text-primary font-semibold tabular-nums">
                    {formatDate(request.endDate)}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-surface-muted">
                  <span className="text-text-muted">{tx("rentalDuration")}</span>
                  <span className="text-text-primary font-semibold tabular-nums">
                    {request.days} {request.days === 1 ? tx("common.night") : tx("common.nights")}
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Right: Request details */}
          <div className="lg:col-span-4">
            <Card className="p-6">
              <h3 className="text-heading-3 font-semibold text-text-primary mb-4">
                {tx("requestStatus")}
              </h3>
              <div className="flex items-center gap-3 mb-6">
                <Badge variant={statusBadgeVariant[request.status]} className="text-[11px]">
                  {statusLabelMap[request.status]}
                </Badge>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-surface-muted">
                  <span className="text-text-muted">{tx("listing.estimatedTotal")}</span>
                  <span className="text-text-primary font-semibold tabular-nums">
                    {formatPriceFull(request.totalPrice, locale)}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-surface-muted">
                  <span className="text-text-muted">{tx("listing.requestPending")}</span>
                  <span className="text-text-primary font-semibold tabular-nums">
                    {formatDate(request.createdAt)}
                  </span>
                </div>

                {request.owner && (
                  <div className="pt-4 border-t border-border-soft">
                    <h4 className="text-label font-semibold text-text-primary mb-3">
                      {tx("owner")}
                    </h4>
                    <div className="flex items-start gap-3">
                      <Avatar
                        src={request.owner.avatarUrl}
                        alt={request.owner.name}
                        fallback={request.owner.name.charAt(0).toUpperCase() || "?"}
                        size="md"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-text-primary text-sm">
                          {request.owner.name}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {request.renter && (
                  <div className="pt-4 border-t border-border-soft">
                    <h4 className="text-label font-semibold text-text-primary mb-3">
                      {tx("common.renter")}
                    </h4>
                    <div className="flex items-start gap-3">
                      <Avatar
                        src={request.renter.avatarUrl}
                        alt={request.renter.name}
                        fallback={(request.renter.name.charAt(0) || "?").toUpperCase()}
                        size="md"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-text-primary text-sm">
                          {request.renter.name || tx("common.renter")}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Owner actions — RLS + DB trigger enforce who may call these. */}
                {isOwner && request.status === "pending" && (
                  <div className="pt-4 border-t border-border-soft flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      disabled={updating}
                      onClick={() => handleStatusChange("accepted")}
                    >
                      {tx("common.accept")}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      disabled={updating}
                      onClick={() => handleStatusChange("rejected")}
                    >
                      {tx("common.reject")}
                    </Button>
                  </div>
                )}
                {isOwner && request.status === "accepted" && (
                  <div className="pt-4 border-t border-border-soft">
                    <Button
                      size="sm"
                      className="w-full"
                      disabled={updating}
                      onClick={() => handleStatusChange("completed")}
                    >
                      {tx("common.markCompleted")}
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
