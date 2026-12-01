"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Krili — shared content container.
 *
 * Every section (navbar, hero, categories, listings, CTA band, trust,
 * footer) uses this so all left edges align on every breakpoint:
 * max-w-7xl mx-auto px-4 sm:px-6 lg:px-8.
 */
export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** When true, removes horizontal padding (full-bleed sections). */
  bleed?: boolean;
}

export function Container({ className, bleed = false, ...props }: ContainerProps) {
  return (
    <div
      {...props}
      className={cn(
        "max-w-7xl mx-auto",
        bleed ? "" : "px-4 sm:px-6 lg:px-8",
        className
      )}
    />
  );
}
