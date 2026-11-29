"use client";

import * as React from "react";
import { Camera, PartyPopper, Wrench } from "lucide-react";
import { useLanguage } from "@/lib/hooks/use-language";
import { useCategories } from "@/lib/hooks/use-categories";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ElementType> = {
  photography: Camera,
  tools: Wrench,
  events: PartyPopper,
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
  const { tx, locale } = useLanguage();
  const { categories } = useCategories();

  const chipClass = (active: boolean) =>
    cn(
      "flex items-center gap-2 shrink-0 h-10 px-4 rounded-full border text-sm font-medium whitespace-nowrap transition-colors",
      active
        ? "bg-primary-soft text-primary border-primary"
        : "border-border bg-surface text-text-secondary hover:bg-surface-muted hover:text-text-primary"
    );

  return (
    <div className={cn("w-full overflow-x-auto pb-1 scrollbar-hide", className)}>
      <div className="flex items-center gap-2">
        <button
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
