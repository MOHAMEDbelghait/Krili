"use client";

import * as React from "react";
import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/hooks/use-language";
import { createClient } from "@/lib/supabase/client";
import { AuthLayout } from "@/components/krili/auth-layout";
import { AuthFormField } from "@/components/krili/auth-form-field";

function safeNext(raw: string | null): string {
  // Only allow same-site relative paths.
  return raw && raw.startsWith("/") && !raw.startsWith("//") ? raw : "/explore";
}

function LoginForm() {
  const { tx } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setServerError(null);

    if (!email || !password) {
      setError(tx("common.required"));
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        const message =
          authError.message.toLowerCase().includes("user not found") ||
          authError.message.toLowerCase().includes("invalid login")
            ? tx("auth.invalidCredentials")
            : tx("auth.genericError");
        setServerError(message);
        setError(message);
        return;
      }

      router.push(next);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
            {tx("auth.signInTitle")}
          </h1>
          <p className="text-text-secondary text-sm">
            {tx("auth.signInSubhead")}
          </p>
        </div>

        {serverError && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-error/30 bg-error-soft p-4"
          >
            <AlertCircle className="h-5 w-5 shrink-0 text-error mt-0.5" />
            <span className="text-sm text-error">{serverError}</span>
          </div>
        )}

        {error && !serverError && (
          <p className="text-sm text-error" role="alert">
            {error}
          </p>
        )}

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
          autoComplete="current-password"
          toggleable
          shown={showPassword}
          onToggleShown={() => setShowPassword((s) => !s)}
          dir="ltr"
        />

        <Button
          type="submit"
          className="w-full h-12 bg-forest-500 text-white hover:bg-emerald-600 shadow-sm"
          disabled={submitting}
        >
          {submitting ? tx("loading") : tx("nav.signIn")}
        </Button>

        <p className="text-caption text-text-muted text-center mt-6">
          {tx("common.dontHaveAccount")}{" "}
          <Link
            href="/signup"
            className="text-emerald font-medium hover:underline"
          >
            {tx("common.createAccount")}
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
