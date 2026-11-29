/**
 * Krili — Formatting utilities
 * Prices are always shown in DZD with tabular-friendly formatting.
 * Dates are locale-aware.
 */

import { type Locale } from "./i18n";

export function formatPrice(
  amount: number,
  locale: Locale = "en",
  opts: { suffix?: boolean } = {}
): string {
  const formatter = new Intl.NumberFormat(locale === "ar" ? "ar-SA" : "en-DZ", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    useGrouping: true,
  });
  const formatted = formatter.format(amount);
  return opts.suffix ? `${formatted} DZD` : formatted;
}

export function formatPriceFull(amount: number, locale: Locale = "en"): string {
  return formatPrice(amount, locale, { suffix: true });
}

export function formatDate(
  date: string | Date,
  locale: Locale = "en",
  options: Intl.DateTimeFormatOptions = {}
): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const defaultOptions: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    ...options,
  };
  const l = locale === "ar" ? "ar-SA" : locale === "fr" ? "fr-FR" : "en-US";
  return new Intl.DateTimeFormat(l, defaultOptions).format(d);
}

export function formatRelativeDate(
  date: string | Date,
  locale: Locale = "en"
): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const l = locale === "ar" ? "ar-SA" : locale === "fr" ? "fr-FR" : "en-US";
  return new Intl.RelativeTimeFormat(l, { numeric: "auto" }).format(
    Math.round((d.getTime() - Date.now()) / (1000 * 60 * 60 * 24)),
    "day"
  );
}

export function formatCurrency(amount: number, locale: Locale = "en"): string {
  const l = locale === "ar" ? "ar-SA" : locale === "fr" ? "fr-FR" : "en-DZ";
  return new Intl.NumberFormat(l, {
    style: "currency",
    currency: "DZD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
