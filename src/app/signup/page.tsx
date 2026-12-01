"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/hooks/use-language";
import { createClient } from "@/lib/supabase/client";
import { AuthLayout } from "@/components/krili/auth-layout";
import {
  AuthFormField,
  AuthPasswordStrength,
  TermsAgreement,
} from "@/components/krili/auth-form-field";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignupPage() {
  const { tx } = useLanguage();
  const router = useRouter();

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [checkEmail, setCheckEmail] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [termsAgreed, setTermsAgreed] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setServerError(null);

    if (!fullName.trim() || !email || !password) {
      setError(tx("common.required"));
      return;
    }
    if (!EMAIL_RE.test(email)) {
      setError(tx("common.invalidEmail"));
      return;
    }
    if (password.length < 6) {
      setError(tx("common.tooShort"));
      return;
    }
    if (password !== confirmPassword) {
      setError(tx("auth.passwordMismatch"));
      return;
    }
    if (!termsAgreed) {
      setError(tx("common.required"));
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName.trim() },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (authError) {
        const message =
          authError.message.toLowerCase().includes("already exists") ||
          authError.message.toLowerCase().includes("already registered")
            ? tx("auth.errorEmailExists")
            : tx("auth.genericError");
        setServerError(message);
        setError(message);
        return;
      }

      if (data.session) {
        router.push("/explore");
        router.refresh();
      } else {
        setCheckEmail(true);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (checkEmail) {
    return (
      <AuthLayout>
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-soft mb-4">
            <AlertCircle className="h-6 w-6 text-emerald" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-forest mb-2">
            {tx("auth.signUpTitle")}
          </h1>
          <p className="text-base text-slate-600 mb-6 max-w-md mx-auto">
            {tx("auth.checkEmail")}
          </p>
          <Button asChild className="w-full" onClick={() => setCheckEmail(false)}>
            <Link href="/login">{tx("nav.signIn")}</Link>
          </Button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-forest mb-2">
            {tx("auth.signUpTitle")}
          </h1>
          <p className="mt-2 text-base text-slate-600">
            {tx("auth.signUpSubhead")}
          </p>
        </div>

        {serverError && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4"
          >
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
            <span className="text-sm text-red-600">{serverError}</span>
          </div>
        )}

        {error && !serverError && (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <AuthFormField
          id="full-name"
          labelKey="common.name"
          icon="user"
          value={fullName}
          onChange={setFullName}
          autoComplete="name"
          dir="auto"
        />

        <AuthFormField
          id="email"
          labelKey="common.email"
          icon="mail"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
          dir="ltr"
        />

        <AuthFormField
          id="password"
          labelKey="common.password"
          icon="lock"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
          toggleable
          shown={showPassword}
          onToggleShown={() => setShowPassword((s) => !s)}
          dir="ltr"
        />
        <AuthPasswordStrength value={password} />

        <AuthFormField
          id="confirm-password"
          labelKey="common.confirmPassword"
          icon="lock"
          type="password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          autoComplete="new-password"
          toggleable
          shown={showConfirmPassword}
          onToggleShown={() => setShowConfirmPassword((s) => !s)}
          dir="ltr"
        />

        <div className="mt-1 flex items-start gap-2">
          <input
            id="terms"
            type="checkbox"
            required
            checked={termsAgreed}
            onChange={(e) => setTermsAgreed(e.target.checked)}
            className="peer sr-only"
          />
          <span
            className={cn(
              "inline-block size-5 shrink-0 rounded-md border border-slate-300 transition-colors focus-within:ring-4 focus-within:ring-emerald-500/30",
              termsAgreed
                ? "bg-emerald-600 border-emerald-600"
                : "bg-white"
            )}
          >
            {termsAgreed && <Check className="size-3.5 text-white" />}
          </span>
          <label
            htmlFor="terms"
            className="text-sm text-slate-600 leading-relaxed cursor-pointer select-none"
          >
            <TermsAgreement />
          </label>
        </div>

        <Button
          type="submit"
          className="mt-2 w-full h-12 rounded-xl bg-forest text-white font-semibold hover:bg-forest-800 focus-visible:ring-4 focus-visible:ring-emerald-500/30 transition-colors"
          disabled={submitting}
        >
          {submitting ? tx("loading") : tx("common.createAccount")}
        </Button>

        <p className="mt-6 text-center text-sm text-slate-600">
          {tx("common.alreadyHaveAccount")}{" "}
          <Link
            href="/login"
            className="text-emerald-700 font-medium hover:underline"
          >
            {tx("nav.signIn")}
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
