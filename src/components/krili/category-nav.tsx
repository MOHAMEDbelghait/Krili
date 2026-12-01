"use client";

import * as React from "react";
import { Camera, PartyPopper, Wrench, MapPin, Award, Smartphone, Mic } from "lucide-react";
import { useLanguage } from "@/lib/hooks/use-language";
import { useCategories } from "@/lib/hooks/use-categories";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ElementType> = {
  photography: Camera,
  tools: Wrench,
  events: PartyPopper,
  camping: MapPin,
  sports: Award,
  electronics: Smartphone,
  music: Mic,
  party: PartyPopper,
};

interface CategoryNavProps {
  className?: string;
  onSelect?: (categoryId: string) => void;
  selected?: string;
}

export function CategoryNav({
  className,
  onSelect,
  selected,
}: CategoryNavProps) {
  const { tx, locale, isRTL } = useLanguage();
  const { categories } = useCategories();

  const chipClass = (active: boolean) =>
    cn(
      "flex items-center gap-2 shrink-0 h-10 px-4 rounded-full border text-sm font-medium whitespace-nowrap transition-colors",
      active
        ? "bg-primary-soft text-primary border-primary"
        : "border-border bg-surface text-text-secondary hover:bg-surface-muted hover:text-text-primary"
    );

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "flex items-center gap-2 overflow-x-auto snap-x scrollbar-hide pb-1 lg:flex-wrap",
          isRTL ? "rtl:" : ""
        )}
      >
        <button
          id="category-chip-"
          type="button"
          onClick={() => onSelect?.("")}
          aria-pressed={!selected}
          className={chipClass(!selected)}
        >
          {tx("common.allCategories")}
        </button>
        {categories.map((cat) => {
          const Icon = ICONS[cat.slug] ?? Camera;
          const isSelected = selected === cat.slug;
          return (
            <button
              key={cat.slug}
              id={`category-chip-${cat.slug}`}
              type="button"
              onClick={() => onSelect?.(cat.slug)}
              aria-pressed={isSelected}
              className={chipClass(isSelected)}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{cat.label[locale] ?? cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
