"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/krili/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/hooks/use-language";
import { createClient } from "@/lib/supabase/client";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignupPage() {
  const { tx } = useLanguage();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checkEmail, setCheckEmail] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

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

    setSubmitting(true);
    try {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          // Read by the handle_new_user trigger to create the profile row.
          data: { full_name: fullName.trim() },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (authError) {
        setError(tx("auth.genericError"));
        return;
      }

      if (data.session) {
        // Email confirmation disabled — signed in immediately.
        router.push("/explore");
        router.refresh();
      } else {
        // Email confirmation enabled — no session until the user confirms.
        setCheckEmail(true);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <h1 className="text-heading-1 font-semibold text-text-primary mb-1">
        {tx("auth.signUpTitle")}
      </h1>
      <p className="text-text-secondary text-sm mb-6">
        {tx("auth.signUpSubhead")}
      </p>

      {checkEmail ? (
        <div className="space-y-4">
          <p className="text-sm text-text-secondary">{tx("auth.checkEmail")}</p>
          <Button asChild className="w-full">
            <Link href="/login">{tx("nav.signIn")}</Link>
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="full-name" className="text-label font-semibold text-text-primary block">
              {tx("common.name")}
            </label>
            <Input
              id="full-name"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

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
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="confirm-password" className="text-label font-semibold text-text-primary block">
              {tx("common.confirmPassword")}
            </label>
            <Input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="text-sm text-error" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? tx("loading") : tx("common.createAccount")}
          </Button>
        </form>
      )}

      {!checkEmail && (
        <p className="text-caption text-text-muted text-center mt-6">
          {tx("common.alreadyHaveAccount")}{" "}
          <Link href="/login" className="text-primary font-medium hover:underline">
            {tx("nav.signIn")}
          </Link>
        </p>
      )}
    </AuthLayout>
  );
}
