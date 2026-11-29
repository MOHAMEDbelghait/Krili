"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as React from "react";
import { Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/hooks/use-language";
import { useAuthUser } from "@/lib/hooks/use-auth-user";
import { useMyProfile } from "@/lib/hooks/use-my-profile";
import { AvatarDialog } from "@/components/krili/avatar-dialog";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { Locale, TranslationKey } from "@/lib/i18n";

const NAV_ITEMS: { key: TranslationKey; href: string; label: string }[] = [
  { key: "nav.explore", href: "/explore", label: "Explore" },
  { key: "nav.myRentals", href: "/my-rentals", label: "My Rentals" },
];

export function Navbar() {
  const { locale, setLocale, tx } = useLanguage();
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="flex items-center justify-between px-4 py-3 lg:px-8 lg:py-4">
        <div className="flex items-center gap-3 lg:gap-4">
          <Link href="/" className="flex items-center">
            <img
              src="/brand/krili-logo.jpg"
              alt="Krili"
              className="h-9 w-auto"
            />
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "text-sm font-medium text-text-secondary transition-colors hover:text-text-primary",
                pathname === item.href ? "text-text-primary" : ""
              )}
            >
              {tx(item.key)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 lg:gap-4">
          <LanguageButton locale={locale} setLocale={setLocale} />
          <UserMenu />
        </div>
      </div>
    </nav>
  );
}

// Language names are always shown in their native script — that is the
// convention for language pickers and avoids translated exonyms.
const LANGUAGES: { code: Locale; native: string }[] = [
  { code: "en", native: "English" },
  { code: "fr", native: "Français" },
  { code: "ar", native: "العربية" },
];

function LanguageButton({
  locale,
  setLocale,
}: {
  locale: Locale;
  setLocale: (l: Locale) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          aria-label="Language"
          className="gap-1.5 px-3"
        >
          <Globe className="h-4 w-4 text-text-muted" />
          <span className="text-xs font-semibold uppercase">{locale}</span>
          <ChevronDown className="h-3.5 w-3.5 text-text-muted" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-36">
        <DropdownMenuRadioGroup value={locale} onValueChange={(v) => setLocale(v as Locale)}>
          {LANGUAGES.map((l) => (
            <DropdownMenuRadioItem key={l.code} value={l.code}>
              {l.native}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function UserMenu() {
  const { tx } = useLanguage();
  const { user, loading } = useAuthUser();
  const { profile } = useMyProfile();
  const router = useRouter();
  const [avatarDialogOpen, setAvatarDialogOpen] = React.useState(false);

  if (loading) {
    return <div className="hidden sm:block h-10 w-28" aria-hidden />;
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" asChild>
          <Link href="/login">{tx("nav.signIn")}</Link>
        </Button>
        <Button size="sm" asChild>
          <Link href="/signup">{tx("nav.signUp")}</Link>
        </Button>
      </div>
    );
  }

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const displayName =
    profile?.fullName ||
    (user.user_metadata?.full_name as string | undefined) ||
    user.email ||
    tx("nav.profile");

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Avatar
              src={profile?.avatarUrl}
              fallback={displayName.charAt(0).toUpperCase()}
              size="sm"
              className="h-7 w-7"
            />
            <span className="hidden sm:inline max-w-[10rem] truncate">
              {displayName}
            </span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setAvatarDialogOpen(true)}>
            {tx("common.profilePhoto")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/my-listings">{tx("nav.myListings")}</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/my-rentals">{tx("nav.myRentals")}</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleSignOut}>
            {tx("nav.signOut")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AvatarDialog open={avatarDialogOpen} onOpenChange={setAvatarDialogOpen} />
    </>
  );
}
