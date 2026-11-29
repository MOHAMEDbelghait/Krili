/**
 * Krili — Supabase write mutations.
 * renter_id / owner_id always come from the authenticated session or are
 * enforced by RLS — never trust client-supplied ids.
 */

import { createClient } from "./client";
import type { RequestStatus } from "./queries";

export interface CreateRentalRequestInput {
  listingId: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  /** Price snapshots stored on the request row (immutable per DB trigger). */
  pricePerDay: number;
  totalPrice: number;
}

export interface CreateListingInput {
  title: string;
  description: string;
  /** Category slug resolved to its uuid before calling. */
  categoryId: string;
  city: string;
  dailyPrice: number;
  imageUrl?: string | null;
}

/**
 * Publish a new listing. owner_id always comes from the authenticated
 * session — never from caller input — and status is fixed to 'published'.
 * RLS additionally enforces owner_id = auth.uid() on insert.
 */
export async function createListing(input: CreateListingInput) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { data: null, error: new Error("Not authenticated") };
  }

  const { data, error } = await supabase
    .from("listings")
    .insert({
      owner_id: user.id,
      category_id: input.categoryId,
      title: input.title.trim(),
      description: input.description.trim(),
      city: input.city.trim(),
      daily_price: input.dailyPrice,
      image_url: input.imageUrl?.trim() || null,
      status: "published",
    })
    .select("id")
    .single();

  return { data, error };
}

/**
 * Archive or republish a listing. Only 'published' ↔ 'archived' is
 * meaningful; RLS restricts updates to the owner. The session user is
 * verified first so unauthenticated calls fail fast.
 */
export async function updateListingStatus(
  id: string,
  status: "published" | "archived"
) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { data: null, error: new Error("Not authenticated") };
  }

  const { data, error } = await supabase
    .from("listings")
    .update({ status })
    .eq("id", id)
    .select("id, status")
    .single();

  return { data, error };
}

/**
 * Set or clear the signed-in user's avatar_url. Only avatar_url is
 * written — the profiles_update_own RLS policy scopes the row to
 * auth.uid(), so no other profile field can be changed this way.
 */
export async function updateMyAvatar(avatarUrl: string | null) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { data: null, error: new Error("Not authenticated") };
  }

  const { data, error } = await supabase
    .from("profiles")
    .update({ avatar_url: avatarUrl })
    .eq("id", user.id)
    .select("id, avatar_url")
    .single();

  return { data, error };
}

export async function createRentalRequest(input: CreateRentalRequestInput) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { data: null, error: new Error("Not authenticated") };
  }

  const { data, error } = await supabase
    .from("rental_requests")
    .insert({
      listing_id: input.listingId,
      renter_id: user.id,
      start_date: input.startDate,
      end_date: input.endDate,
      price_per_day: input.pricePerDay,
      total_price: input.totalPrice,
      status: "pending",
    })
    .select()
    .single();

  return { data, error };
}

/**
 * Update a request's status. Only the listing owner may do this (RLS),
 * and the DB trigger enforces the lifecycle:
 * pending -> accepted | rejected, accepted -> completed.
 */
export async function updateRequestStatus(id: string, status: RequestStatus) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("rental_requests")
    .update({ status })
    .eq("id", id)
    .select()
    .single();

  return { data, error };
}
