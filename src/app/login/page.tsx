"use client";

import * as React from "react";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthLayout } from "@/components/krili/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/hooks/use-language";
import { createClient } from "@/lib/supabase/client";

function safeNext(raw: string | null): string {
  // Only allow same-site relative paths.
  return raw && raw.startsWith("/") && !raw.startsWith("//") ? raw : "/explore";
}

function LoginForm() {
  const { tx } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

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
        setError(
          authError.message.toLowerCase().includes("invalid")
            ? tx("auth.invalidCredentials")
            : tx("auth.genericError")
        );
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
      <h1 className="text-heading-1 font-semibold text-text-primary mb-1">
        {tx("auth.signInTitle")}
      </h1>
      <p className="text-text-secondary text-sm mb-6">
        {tx("auth.signInSubhead")}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-label font-semibold text-text-primary block">
                {tx("common.email")}
              </label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-label font-semibold text-text-primary block">
                {tx("common.password")}
              </label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="text-sm text-error" role="alert">
                {error}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? tx("loading") : tx("nav.signIn")}
            </Button>
      </form>

      <p className="text-caption text-text-muted text-center mt-6">
        {tx("common.dontHaveAccount")}{" "}
        <Link href="/signup" className="text-primary font-medium hover:underline">
          {tx("common.createAccount")}
        </Link>
      </p>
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
