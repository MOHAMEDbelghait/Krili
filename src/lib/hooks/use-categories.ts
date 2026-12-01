"use client";

import * as React from "react";
import { fetchCategories, type Category } from "@/lib/supabase/queries";
import { useLanguage } from "@/lib/hooks/use-language";
import { CATEGORY_PRESENTATION } from "@/lib/data";

// Categories are static reference data — share one fetch across all
// components on the page instead of querying per component.
let categoriesCache: Category[] | null = null;
let categoriesPromise: Promise<Category[]> | null = null;

function loadCategories(): Promise<Category[]> {
  if (categoriesCache) return Promise.resolve(categoriesCache);
  if (!categoriesPromise) {
    categoriesPromise = fetchCategories()
      .then((data) => {
        categoriesCache = data;
        return data;
      })
      .finally(() => {
        categoriesPromise = null;
      });
  }
  return categoriesPromise;
}

/**
 * Fetches the categories table once per page load (shared cache), then
 * merges it with the static presentation in data.ts so categories that
 * exist in presentation but not (yet) in the DB are still shown. Both the
 * landing page and /explore use this hook so the category list never
 * drifts apart between the two pages.
 */
export function useCategories() {
  const { locale } = useLanguage();
  const [categories, setCategories] = React.useState<Category[]>(categoriesCache ?? []);
  const [loading, setLoading] = React.useState(categoriesCache === null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    loadCategories()
      .then((dbCategories) => {
        const dbSlugs = new Set(dbCategories.map((c) => c.slug));
        const extra = CATEGORY_PRESENTATION.filter((c) => !dbSlugs.has(c.slug)).map((c) => ({
          id: c.slug,
          slug: c.slug,
          name: c.label[locale] ?? c.slug,
          label: c.label,
          icon: c.icon,
        }));
        const merged = [...dbCategories, ...extra];
        if (!cancelled) {
          setCategories(merged);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Failed to load categories");
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [locale]);

  return { categories, loading, error };
}
