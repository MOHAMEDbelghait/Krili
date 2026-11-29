"use client";

import * as React from "react";
import { Search, MapPin, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/lib/hooks/use-language";
import { useCategories } from "@/lib/hooks/use-categories";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  className?: string;
  onSearch?: (params: { q?: string; category?: string; city?: string }) => void;
  initialQ?: string;
  initialCategory?: string;
  initialCity?: string;
  /** Show the category selector. Explore uses CategoryNav instead. */
  showCategory?: boolean;
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[11px] font-semibold text-text-muted mb-0.5">
      {children}
    </span>
  );
}

export function SearchBar({
  className,
  onSearch,
  initialQ = "",
  initialCategory = "",
  initialCity = "",
  showCategory = true,
}: SearchBarProps) {
  const { tx, locale } = useLanguage();
  const { categories } = useCategories();
  const [q, setQ] = React.useState(initialQ);
  const [category, setCategory] = React.useState(initialCategory);
  const [city, setCity] = React.useState(initialCity);

  // Keep fields in sync when the parent state changes (URL navigation,
  // back/forward, clear filters). Adjust-state-during-render pattern.
  const [synced, setSynced] = React.useState({
    q: initialQ,
    category: initialCategory,
    city: initialCity,
  });
  if (
    synced.q !== initialQ ||
    synced.category !== initialCategory ||
    synced.city !== initialCity
  ) {
    setSynced({ q: initialQ, category: initialCategory, city: initialCity });
    setQ(initialQ);
    setCategory(initialCategory);
    setCity(initialCity);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.({ q, category: category || undefined, city });
  };

  // Radix Select cannot use "" as an item value — "all" is the sentinel
  // for clearing the category filter.
  const ALL_CATEGORIES = "__all__";
  const selectValue = category || ALL_CATEGORIES;

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "w-full max-w-4xl rounded-2xl border border-border bg-surface shadow-sm",
        className
      )}
    >
      <div
        className={cn(
          "grid",
          showCategory
            ? "lg:grid-cols-[1.2fr_1fr_1fr_auto]"
            : "lg:grid-cols-[1fr_1fr_auto]"
        )}
      >
        {/* What */}
        <div className="relative flex flex-col justify-center px-4 py-3 border-border-soft max-lg:border-b lg:border-e focus-within:bg-surface-muted/50 transition-colors">
          <FieldLabel>{tx("search.what")}</FieldLabel>
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 shrink-0 text-text-muted" />
            <input
              className="flex-1 min-w-0 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
              placeholder={tx("whatAreYouLookingFor")}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                className="text-text-muted hover:text-text-primary transition-colors"
                aria-label="Clear"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category */}
        {showCategory && (
        <div className="relative flex flex-col justify-center px-4 py-3 border-border-soft max-lg:border-b lg:border-e focus-within:bg-surface-muted/50 transition-colors">
          <FieldLabel>{tx("category")}</FieldLabel>
          <Select
            value={selectValue}
            onValueChange={(v) => setCategory(v === ALL_CATEGORIES ? "" : v)}
          >
            <SelectTrigger
              aria-label={tx("category")}
              className="h-auto w-full justify-between rounded-none border-0 bg-transparent px-0 py-0 text-start shadow-none focus:border-transparent"
            >
              <SelectValue className="truncate" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_CATEGORIES}>
                {tx("common.allCategories")}
              </SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.slug} value={cat.slug}>
                  {cat.label[locale] ?? cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        )}

        {/* Where */}
        <div className="relative flex flex-col justify-center px-4 py-3 border-border-soft max-lg:border-b lg:border-e focus-within:bg-surface-muted/50 transition-colors">
          <FieldLabel>{tx("search.where")}</FieldLabel>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-text-muted" />
            <input
              className="flex-1 min-w-0 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
              placeholder={tx("cityPlaceholder")}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center p-2 lg:ps-0">
          <button
            type="submit"
            className="flex h-full min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-hover lg:w-auto"
          >
            <Search className="h-4 w-4" />
            {tx("common.search")}
          </button>
        </div>
      </div>
    </form>
  );
}
