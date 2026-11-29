"use client";

import * as React from "react";
import { fetchCategories, type Category } from "@/lib/supabase/queries";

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

/** Fetches the categories table once per page load (shared cache). */
export function useCategories() {
  const [categories, setCategories] = React.useState<Category[]>(categoriesCache ?? []);
  const [loading, setLoading] = React.useState(categoriesCache === null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    loadCategories()
      .then((data) => {
        if (!cancelled) {
          setCategories(data);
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
  }, []);

  return { categories, loading, error };
}
