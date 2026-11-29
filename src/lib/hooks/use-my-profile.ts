"use client";

import * as React from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuthUser } from "./use-auth-user";

export interface MyProfile {
  id: string;
  fullName: string;
  avatarUrl: string | null;
}

function mapProfile(
  data: { id: string; full_name: string | null; avatar_url: string | null } | null
): MyProfile | null {
  if (!data) return null;
  return {
    id: data.id,
    fullName: data.full_name ?? "",
    avatarUrl: data.avatar_url ?? null,
  };
}

/**
 * The signed-in user's own profile row (full_name, avatar_url).
 * RLS already restricts profiles SELECT to authenticated users.
 */
export function useMyProfile() {
  const { user, loading: authLoading } = useAuthUser();
  const [profile, setProfile] = React.useState<MyProfile | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;

    if (!user) {
      // Deferred so setState doesn't run synchronously in the effect body.
      Promise.resolve().then(() => {
        if (!cancelled) {
          setProfile(null);
          setLoading(false);
        }
      });
      return () => {
        cancelled = true;
      };
    }

    const supabase = createClient();
    supabase
      .from("profiles")
      .select("id, full_name, avatar_url")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (cancelled) return;
        setProfile(mapProfile(data));
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  /** Re-fetch the profile (call after avatar upload/remove). */
  const refresh = React.useCallback(async () => {
    if (!user) return;
    const supabase = createClient();
    const { data } = await supabase
      .from("profiles")
      .select("id, full_name, avatar_url")
      .eq("id", user.id)
      .maybeSingle();
    setProfile(mapProfile(data));
  }, [user]);

  return { profile, loading: authLoading || loading, refresh };
}
