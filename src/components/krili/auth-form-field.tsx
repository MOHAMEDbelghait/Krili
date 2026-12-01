"use client";

import Link from "next/link";
import * as React from "react";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/hooks/use-language";
import type { TranslationKey } from "@/lib/i18n";

const FIELD_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  user: User,
  mail: Mail,
  lock: Lock,
};

interface AuthFormFieldProps {
  id: string;
  labelKey: TranslationKey;
  type?: "text" | "email" | "password";
  icon?: keyof typeof FIELD_ICONS;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  /** Password field: show/hide toggle */
  toggleable?: boolean;
  shown?: boolean;
  onToggleShown?: () => void;
  dir?: string;
}

export function AuthFormField({
  id,
  labelKey,
  type = "text",
  icon,
  value,
  onChange,
  error,
  required = true,
  autoComplete,
  toggleable = false,
  shown = false,
  onToggleShown,
  dir = "ltr",
}: AuthFormFieldProps) {
  const { tx } = useLanguage();
  const Icon = icon ? FIELD_ICONS[icon] : undefined;
  const inputId = id;
  const errorId = `${inputId}-error`;
  const displayType = toggleable ? (shown ? "text" : "password") : type;

  return (
    <div className="space-y-2">
      <label
        htmlFor={inputId}
        className="text-label font-semibold text-text-primary block"
      >
        {tx(labelKey)}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 shrink-0",
              dir === "rtl" ? "rtl:left-auto rtl:right-3" : ""
            )}
            aria-hidden="true"
          />
        )}
        <input
          id={inputId}
          type={displayType}
          autoComplete={autoComplete}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck="false"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          dir={dir}
          className={cn(
            "flex h-12 w-full rounded-xl border bg-surface px-4 py-2 pl-10 pr-3 text-text-primary shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald disabled:cursor-not-allowed disabled:opacity-50",
            error ? "border-error focus:ring-error focus:border-error" : "border-border",
            toggleable ? "pr-10" : "",
            dir === "rtl" ? "rtl:pl-3 rtl:pr-10 rtl:text-right" : ""
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? errorId : undefined}
          placeholder={tx(labelKey)}
        />
        {toggleable && (
          <button
            type="button"
            onClick={onToggleShown}
            aria-label={tx("auth.showPassword")}
            className={cn(
              "absolute inset-y-0 right-0 pr-3 shrink-0",
              dir === "rtl" ? "rtl:right-auto rtl:left-0" : ""
            )}
          >
            {shown ? (
              <EyeOff className="h-4 w-4 text-text-muted" />
            ) : (
              <Eye className="h-4 w-4 text-text-muted" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p id={errorId} className="text-sm text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Simple password strength indicator: 3 filled segments.
 * Hidden while the field is empty. Criteria: any char (>0), >= 6 chars
 * (matches backend minimum), >= 9 chars (strong).
 * Neutral track slate-200; filled orange for weak/medium, emerald for strong.
 */
export function AuthPasswordStrength({ value }: { value: string }) {
  const { tx } = useLanguage();
  const len = value.length;
  if (len === 0) return null;

  const criteria = [len > 0, len >= 6, len >= 9];
  const filledCount = criteria.filter(Boolean).length;

  let strength = "weak";
  if (filledCount >= 3) strength = "strong";
  else if (filledCount >= 2) strength = "medium";

  const isStrong = strength === "strong";

  return (
    <div className="flex items-center gap-2 mt-1">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={cn(
            "h-1.5 w-1/3 rounded-full transition-colors duration-200",
            criteria[i]
              ? isStrong
                ? "bg-emerald"
                : "bg-orange"
              : "bg-slate-200"
          )}
        />
      ))}
      <span className="ml-1.5 text-xs font-semibold">
        {filledCount >= 3
          ? tx("auth.strength.strong")
          : filledCount >= 2
            ? tx("auth.strength.medium")
            : tx("auth.strength.weak")}
      </span>
    </div>
  );
}

/**
 * Renders the translated terms sentence with embedded Terms/Privacy links,
 * safely handling all 3 locales. Placeholders <TermsLink>...</TermsLink> and
 * <PrivacyLink>...</PrivacyLink> are replaced with real links.
 */
export function TermsAgreement() {
  const { tx } = useLanguage();
  const parts = tx("auth.terms.agree").split(
    /(<TermsLink>|<\/TermsLink>|<PrivacyLink>|<\/PrivacyLink>)/
  );

  return (
    <span className="text-sm text-text-secondary leading-relaxed">
      {parts.map((part, i) => {
        if (part === "<TermsLink>") {
          return (
            <Link
              key={i}
              href="/terms"
              className="text-emerald font-medium hover:underline"
            >
              {tx("footer.links.terms")}
            </Link>
          );
        }
        if (part === "</TermsLink>") return null;
        if (part === "<PrivacyLink>") {
          return (
            <Link
              key={i}
              href="/privacy"
              className="text-emerald font-medium hover:underline"
            >
              {tx("footer.links.privacy")}
            </Link>
          );
        }
        if (part === "</PrivacyLink>") return null;
        return part;
      })}
    </span>
  );
}
