"use client";

import * as React from "react";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MapPin, Search, Filter, X, Package } from "lucide-react";
import { Navbar } from "@/components/krili/navbar";
import { Footer } from "@/components/krili/footer";
import { SearchBar } from "@/components/krili/search-bar";
import { ListingCard } from "@/components/krili/listing-card";
import { CategoryNav } from "@/components/krili/category-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type TranslationKey } from "@/lib/i18n";
import { useLanguage } from "@/lib/hooks/use-language";
import {
  fetchPublishedListings,
  type Listing,
} from "@/lib/supabase/queries";
import { cn } from "@/lib/utils";

export default function ExplorePage() {
  const { tx, isRTL } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [listings, setListings] = React.useState<Listing[] | null>(null);
  const [loadError, setLoadError] = React.useState(false);

  const [isPending, startTransition] = React.useTransition();

  React.useEffect(() => {
    let cancelled = false;
    fetchPublishedListings()
      .then((data) => {
        if (!cancelled) setListings(data);
      })
      .catch(() => {
        if (!cancelled) {
          setListings([]);
          setLoadError(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const [q, setQ] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [city, setCity] = useState(searchParams.get("city") ?? "");
  const [minPrice, setMinPrice] = useState(
    searchParams.get("minPrice") ?? ""
  );
  const [maxPrice, setMaxPrice] = useState(
    searchParams.get("maxPrice") ?? ""
  );
  const [sort, setSort] = useState(searchParams.get("sort") ?? "featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Scroll the selected category chip into view on mobile after a category
  // change (client-side navigation keeps the scroll position, so we
  // explicitly bring the chosen chip into view).
  React.useEffect(() => {
    if (!category) return;
    const el = document.getElementById(`category-chip-${category}`);
    el?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: "smooth",
    });
  }, [category, isRTL]);

  // URL is the source of truth for shareable/refreshable state — keep the
  // local states in sync when it changes (back/forward, pasted links).
  // Adjust-state-during-render pattern keyed on the serialized params.
  const paramsKey = searchParams.toString();
  const [prevParamsKey, setPrevParamsKey] = useState(paramsKey);
  if (prevParamsKey !== paramsKey) {
    setPrevParamsKey(paramsKey);
    setQ(searchParams.get("q") ?? "");
    setCategory(searchParams.get("category") ?? "");
    setCity(searchParams.get("city") ?? "");
    setMinPrice(searchParams.get("minPrice") ?? "");
    setMaxPrice(searchParams.get("maxPrice") ?? "");
    setSort(searchParams.get("sort") ?? "featured");
  }

  const allListings = React.useMemo(() => listings ?? [], [listings]);

  const { min: priceMin, max: priceMax } = React.useMemo(() => {
    if (allListings.length === 0) return { min: 0, max: 0 };
    const prices = allListings.map((l) => l.pricePerDay);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [allListings]);

  const filteredListings = React.useMemo<Listing[]>(() => {
    let filtered = allListings;
    if (q) {
      const needle = q.toLowerCase();
      filtered = filtered.filter(
        (l) =>
          l.title.toLowerCase().includes(needle) ||
          l.description.toLowerCase().includes(needle) ||
          l.city.toLowerCase().includes(needle)
      );
    }
    if (category) filtered = filtered.filter((l) => l.categoryId === category);
    if (city) filtered = filtered.filter((l) => l.city.toLowerCase() === city.toLowerCase());
    if (minPrice) {
      const min = parseFloat(minPrice);
      if (!isNaN(min)) filtered = filtered.filter((l) => l.pricePerDay >= min);
    }
    if (maxPrice) {
      const max = parseFloat(maxPrice);
      if (!isNaN(max)) filtered = filtered.filter((l) => l.pricePerDay <= max);
    }

    filtered = [...filtered].sort((a, b) => {
      if (sort === "priceLow") return a.pricePerDay - b.pricePerDay;
      if (sort === "priceHigh") return b.pricePerDay - a.pricePerDay;
      // "featured" falls back to newest first — the schema has no
      // featured flag or ratings.
      return b.createdAt.localeCompare(a.createdAt);
    });
    return filtered;
  }, [q, category, city, minPrice, maxPrice, sort, allListings]);

  const buildParams = (
    overrides: Partial<
      Record<"q" | "category" | "city" | "minPrice" | "maxPrice" | "sort", string>
    > = {}
  ) => {
    const v = { q, category, city, minPrice, maxPrice, sort, ...overrides };
    const params = new URLSearchParams();
    if (v.q) params.set("q", v.q);
    if (v.category) params.set("category", v.category);
    if (v.city) params.set("city", v.city);
    if (v.minPrice) params.set("minPrice", v.minPrice);
    if (v.maxPrice) params.set("maxPrice", v.maxPrice);
    if (v.sort && v.sort !== "featured") params.set("sort", v.sort);
    return params;
  };

  const navigateToSearch = (search?: {
    q?: string;
    category?: string;
    city?: string;
  }) => {
    // SearchBar submits its own field values; the sheet's Apply passes
    // nothing and relies on the current state. Empty strings clear a
    // param; an absent key keeps the existing filter.
    const overrides: Parameters<typeof buildParams>[0] = {};
    if (search) {
      if (search.q !== undefined) overrides.q = search.q;
      if (search.city !== undefined) overrides.city = search.city;
      if (search.category !== undefined) overrides.category = search.category;
    }
    startTransition(() => {
      router.replace(`/explore?${buildParams(overrides)}`, { scroll: false });
    });
  };

  // Category and sort update the URL immediately (replace, not push) so the
  // address bar always reflects the visible results without spamming history.
  const selectCategory = (slug: string) => {
    setCategory(slug);
    router.replace(`/explore?${buildParams({ category: slug })}`, {
      scroll: false,
    });
  };

  const selectSort = (value: string) => {
    setSort(value);
    router.replace(`/explore?${buildParams({ sort: value })}`, {
      scroll: false,
    });
  };

  const clearAllFilters = () => {
    setQ("");
    setCategory("");
    setCity("");
    setMinPrice("");
    setMaxPrice("");
    setSort("featured");
    router.replace("/explore", { scroll: false });
  };

  const activeFilterCount =
    (q ? 1 : 0) +
    (category ? 1 : 0) +
    (city ? 1 : 0) +
    (minPrice ? 1 : 0) +
    (maxPrice ? 1 : 0);

  return (
    <div className="min-h-full flex flex-col bg-background">
      <Navbar />

      {/* Hero / intro section */}
      <section className="px-4 py-6 lg:px-8 lg:py-10">
        <div className="max-w-7xl mx-auto">
          <SearchBar
            initialQ={q}
            initialCity={city}
            onSearch={navigateToSearch}
            showCategory={false}
          />
        </div>
      </section>

      {/* Controls bar */}
      <section className="px-4 py-6 lg:px-8 bg-surface-soft border-y border-border-soft">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-4 items-center lg:justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
              <MapPin className="h-4 w-4 shrink-0 opacity-50" />
              <span id="results-count">
                {filteredListings.length} {tx("common.results")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-caption text-text-muted">{tx("sortBy")}</span>
              <Select value={sort} onValueChange={selectSort}>
                <SelectTrigger className="h-10 w-40" aria-label={tx("sortBy")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">{tx("sortFeatured")}</SelectItem>
                  <SelectItem value="priceLow">{tx("sortPriceLow")}</SelectItem>
                  <SelectItem value="priceHigh">{tx("sortPriceHigh")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={cn(
                "flex items-center gap-2 lg:hidden",
                activeFilterCount > 0
                  ? "border-primary text-primary bg-primary-soft"
                  : "border-border text-text-secondary hover:bg-surface-muted"
              )}
            >
              <Filter className="h-4 w-4" />
              {tx("common.filters")}
              {activeFilterCount > 0 && (
                <Badge variant="secondary" className="ms-1">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </section>

      {/* Mobile filters drawer */}
      <section className="px-4 py-4 lg:hidden">
        <div className="max-w-7xl mx-auto">
          <SheetFilters
            open={filtersOpen}
            onOpenChange={setFiltersOpen}
            minPrice={minPrice}
            setMinPrice={setMinPrice}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            priceMin={priceMin}
            priceMax={priceMax}
            onApply={navigateToSearch}
            tx={tx}
          />
        </div>
      </section>

      {/* Desktop filters bar */}
      <section className="hidden lg:block px-4 py-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder={tx("minDailyPrice")}
                aria-label={tx("minDailyPrice")}
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="h-10 w-32"
              />
              <span className="text-text-muted text-sm">–</span>
              <Input
                type="number"
                placeholder={tx("maxDailyPrice")}
                aria-label={tx("maxDailyPrice")}
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="h-10 w-32"
              />
              <span className="text-caption text-text-muted">DZD {tx("perDay")}</span>
            </div>

            <Button variant="outline" size="sm" onClick={() => navigateToSearch()}>
              {tx("common.apply")}
            </Button>
            {activeFilterCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                {tx("clearFilters")}
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Category nav */}
      <section className="px-4 py-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <CategoryNav selected={category} onSelect={selectCategory} />
        </div>
      </section>

      {/* Results grid */}
      <section
        className={cn(
          "px-4 py-10 lg:px-8",
          isPending ? "opacity-50 transition-opacity duration-200" : ""
        )}
      >
        <div className="max-w-7xl mx-auto">
          {listings === null ? (
            <Card className="p-12 text-center">
              <p className="text-text-secondary text-sm">{tx("loading")}</p>
            </Card>
          ) : loadError ? (
            <Card className="p-12 text-center">
              <p className="text-text-secondary text-sm">{tx("error")}</p>
            </Card>
          ) : filteredListings.length === 0 ? (
            category ? (
              <Card className="p-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-text-muted mx-auto mb-4">
                  <Package className="h-6 w-6" />
                </div>
                <h3 className="text-heading-3 font-semibold text-text-primary mb-2">
                  {tx("category.empty.title")}
                </h3>
                <p className="text-text-secondary text-sm max-w-xs mx-auto mb-6">
                  {tx("category.empty.desc")}
                </p>
                <Button onClick={() => selectCategory("")}>
                  {tx("clearFilters")}
                </Button>
              </Card>
            ) : (
              <Card className="p-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-text-muted mx-auto mb-4">
                  <Search className="h-6 w-6" />
                </div>
                <h3 className="text-heading-3 font-semibold text-text-primary mb-2">
                  {tx("noResults")}
                </h3>
                <p className="text-text-secondary text-sm max-w-xs mx-auto mb-6">
                  {tx("noResultsDescription")}
                </p>
                <Button onClick={clearAllFilters}>
                  {tx("clearFilters")}
                </Button>
              </Card>
            )
          )
          : (
            <div
              className={cn(
                "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
                isRTL ? "rtl" : ""
              )}
            >
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

interface SheetFiltersProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  minPrice: string;
  setMinPrice: (price: string) => void;
  maxPrice: string;
  setMaxPrice: (price: string) => void;
  priceMin: number;
  priceMax: number;
  onApply: () => void;
  tx: (key: TranslationKey) => string;
}

function SheetFilters({
  open,
  onOpenChange,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  priceMin,
  priceMax,
  onApply,
  tx,
}: SheetFiltersProps) {
  return (
    <div className="fixed inset-0 z-40 pointer-events-none">
      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/35 backdrop-blur-sm"
            onClick={() => onOpenChange(false)}
          />
          <aside
            className={cn(
              "fixed inset-y-0 z-50 flex flex-col max-h-full w-full max-w-xs border-s border-border bg-surface shadow-lg",
              "end-0 animate-in ltr:slide-in-from-right-2 rtl:slide-in-from-left-2"
            )}
          >
            <div className="flex items-center justify-between p-4 border-b border-border-soft">
              <h3 className="text-heading-3 font-semibold text-text-primary">
                {tx("common.filters")}
              </h3>
              <button
                onClick={() => onOpenChange(false)}
                className="rounded-sm p-1.5 text-text-muted opacity-70 transition-opacity hover:opacity-100 hover:bg-surface-muted"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto p-4">
              {/* Price range */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-label font-semibold text-text-primary">
                    {tx("priceRange")}
                  </h4>
                  <span className="text-caption text-text-muted">
                    {priceMin}–{priceMax} DZD {tx("perDay")}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    type="number"
                    placeholder={tx("minDailyPrice")}
                    aria-label={tx("minDailyPrice")}
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder={tx("maxDailyPrice")}
                    aria-label={tx("maxDailyPrice")}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-border-soft bg-surface">
              <div className="flex gap-3">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => onOpenChange(false)}>
                  {tx("common.cancel")}
                </Button>
                <Button size="sm" className="flex-1" onClick={onApply}>
                  {tx("common.apply")}
                </Button>
              </div>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}
