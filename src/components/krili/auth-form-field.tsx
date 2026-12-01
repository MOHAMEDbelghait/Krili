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
        className="mb-1.5 block text-sm font-medium text-forest"
      >
        {tx(labelKey)}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            className={cn(
              "absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 shrink-0 text-slate-400",
              dir === "rtl" ? "rtl:end-3 rtl:start-auto" : ""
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
            "h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base shadow-none ps-11 pr-3 transition-colors focus:outline-none",
            error
              ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/15"
              : "focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15",
            toggleable ? "pr-10" : "",
            dir === "rtl" ? "rtl:ps-0 rtl:pe-11 rtl:text-right" : ""
          )}
          placeholder={tx(labelKey)}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? errorId : undefined}
        />
        {toggleable && (
          <button
            type="button"
            onClick={onToggleShown}
            aria-label={tx("auth.showPassword")}
            className={cn(
              "absolute inset-y-0 end-3 pr-2 shrink-0",
              dir === "rtl" ? "rtl:end-auto rtl:start-3" : ""
            )}
          >
            {shown ? (
              <EyeOff className="h-4 w-4 text-slate-400" />
            ) : (
              <Eye className="h-4 w-4 text-slate-400" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p id={errorId} className="text-sm text-red-600" role="alert">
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

  const isStrong = filledCount >= 3;

  return (
    <div className="flex items-center gap-2 mt-1">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={cn(
            "h-1.5 w-1/3 rounded-full transition-colors duration-200",
            criteria[i]
              ? isStrong
                ? "bg-emerald-500"
                : "bg-orange-500"
              : "bg-slate-200"
          )}
        />
      ))}
      <span className="ml-1.5 text-xs font-semibold text-slate-600">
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
    <span className="text-sm text-slate-600 leading-relaxed">
      {parts.map((part, i) => {
        if (part === "<TermsLink>") {
          return (
            <Link
              key={i}
              href="/terms"
              className="text-emerald-700 font-medium hover:underline"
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
              className="text-emerald-700 font-medium hover:underline"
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
