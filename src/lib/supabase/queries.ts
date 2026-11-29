/**
 * Krili — Supabase read queries.
 * All functions use the browser client; pages are client components and
 * RLS scopes every result to the signed-in user (or public rows for
 * anonymous browsing). Errors are thrown so callers can surface them.
 *
 * Row shapes below mirror the SQL migration until generated
 * database.types.ts exists (see docs/supabase-setup.md).
 */

import { createClient } from "./client";
import type { Database } from "./database.types";
import { getCategoryPresentation } from "@/lib/data";
import type { Locale } from "@/lib/i18n";

export type ListingStatus = "published" | "archived";
export type RequestStatus = "pending" | "accepted" | "rejected" | "completed";

export interface OwnerInfo {
  id: string;
  name: string;
  avatarUrl: string | null;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  /** Category slug (e.g. "photography"), resolved from the categories join. */
  categoryId: string;
  city: string;
  pricePerDay: number;
  imageUrl: string | null;
  ownerId: string;
  status: ListingStatus;
  createdAt: string;
  /** Present when the viewer may read the owner's profile (authenticated). */
  owner?: OwnerInfo;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  label: Record<Locale, string>;
  icon: string;
}

export interface RequestListingSummary {
  id: string;
  title: string;
  city: string;
  imageUrl: string | null;
  pricePerDay: number;
  ownerId: string;
}

export interface RentalRequestItem {
  id: string;
  listingId: string;
  renterId: string;
  startDate: string;
  endDate: string;
  pricePerDay: number;
  totalPrice: number;
  status: RequestStatus;
  createdAt: string;
  /** Whole days between start and end, computed for display. */
  days: number;
  listing: RequestListingSummary | null;
  /** Listing owner profile, when readable. */
  owner: OwnerInfo | null;
  /** Renter profile, when readable (e.g. for the listing owner). */
  renter: OwnerInfo | null;
}

// ---- Raw row shapes (derived from generated database.types.ts) ----

type DbTables = Database["public"]["Tables"];
type DbListing = DbTables["listings"]["Row"];
type DbCategory = DbTables["categories"]["Row"];
type DbRequest = DbTables["rental_requests"]["Row"];
type DbProfile = DbTables["profiles"]["Row"];

type CategoryEmbed = Pick<DbCategory, "slug" | "name">;
type ProfileEmbed = Pick<DbProfile, "id" | "full_name" | "avatar_url">;

interface ListingRow extends DbListing {
  categories: CategoryEmbed | CategoryEmbed[] | null;
}

type CategoryRow = Pick<DbCategory, "id" | "slug" | "name">;
type RequestRow = DbRequest;
type ListingSummaryRow = Pick<
  DbListing,
  "id" | "title" | "city" | "image_url" | "daily_price" | "owner_id"
>;
type ProfileRow = ProfileEmbed;

// ---- Mappers ----

// Supabase returns numeric columns as numbers via PostgREST, but be tolerant.
function toNumber(value: number | string): number {
  const n = typeof value === "string" ? parseFloat(value) : value;
  return Number.isFinite(n) ? n : 0;
}

function first<T>(value: T | T[] | null | undefined): T | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

function mapOwner(row: ProfileEmbed | ProfileRow | null | undefined): OwnerInfo | null {
  if (!row?.id) return null;
  return {
    id: row.id,
    name: row.full_name ?? "",
    avatarUrl: row.avatar_url ?? null,
  };
}

function mapListing(row: ListingRow): Listing {
  const category = first(row.categories);
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    categoryId: category?.slug ?? "",
    city: row.city,
    pricePerDay: toNumber(row.daily_price),
    imageUrl: row.image_url ?? null,
    ownerId: row.owner_id,
    status: row.status as ListingStatus,
    createdAt: row.created_at,
  };
}

function requestDays(startDate: string, endDate: string): number {
  const days = Math.ceil(
    (new Date(endDate).getTime() - new Date(startDate).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  return Math.max(1, days);
}

async function enrichRequests(rows: RequestRow[]): Promise<RentalRequestItem[]> {
  if (rows.length === 0) return [];

  const supabase = createClient();
  const listingIds = [...new Set(rows.map((r) => r.listing_id))];

  const { data: listingsData, error: listingsError } = await supabase
    .from("listings")
    .select("id, title, city, image_url, daily_price, owner_id")
    .in("id", listingIds);
  if (listingsError) throw listingsError;

  const listings = (listingsData ?? []) as ListingSummaryRow[];
  const listingById = new Map(listings.map((l) => [l.id, l]));
  const ownerIds = [...new Set(listings.map((l) => l.owner_id))];
  const renterIds = [...new Set(rows.map((r) => r.renter_id))];

  // One batched lookup covers both listing owners and renters. RLS on
  // profiles limits this to rows the current user may read.
  const profileIds = [...new Set([...ownerIds, ...renterIds])];
  const { data: profilesData, error: profilesError } =
    profileIds.length > 0
      ? await supabase
          .from("profiles")
          .select("id, full_name, avatar_url")
          .in("id", profileIds)
      : { data: [], error: null };
  if (profilesError) throw profilesError;

  const profiles = (profilesData ?? []) as ProfileRow[];
  const ownerById = new Map(profiles.map((p) => [p.id, p]));

  return rows.map((r) => {
    const listing = listingById.get(r.listing_id);
    return {
      id: r.id,
      listingId: r.listing_id,
      renterId: r.renter_id,
      startDate: r.start_date,
      endDate: r.end_date,
      pricePerDay: toNumber(r.price_per_day),
      totalPrice: toNumber(r.total_price),
      status: r.status as RequestStatus,
      createdAt: r.created_at,
      days: requestDays(r.start_date, r.end_date),
      listing: listing
        ? {
            id: listing.id,
            title: listing.title,
            city: listing.city,
            imageUrl: listing.image_url ?? null,
            pricePerDay: toNumber(listing.daily_price),
            ownerId: listing.owner_id,
          }
        : null,
      owner: listing ? mapOwner(ownerById.get(listing.owner_id)) : null,
      renter: mapOwner(ownerById.get(r.renter_id)),
    };
  });
}

/** All categories, merged with static presentation labels/icons. */
export async function fetchCategories(): Promise<Category[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, slug, name")
    .order("name");
  if (error) throw error;

  return ((data ?? []) as CategoryRow[]).map((row) => {
    const pres = getCategoryPresentation(row.slug);
    return {
      id: row.id,
      slug: row.slug,
      name: row.name,
      label: pres?.label ?? {
        en: row.name,
        fr: row.name,
        ar: row.name,
      } as Record<Locale, string>,
      icon: pres?.icon ?? "tag",
    };
  });
}

// NOTE: profiles is not embedded here — the anon role has no SELECT grant on
// public.profiles, so the embed would fail for logged-out visitors. Owner
// info is fetched separately for authenticated users in fetchListingById.
const LISTING_SELECT = "*, categories(slug, name)";

/** Published listings with category slug and (when permitted) owner profile. */
export async function fetchPublishedListings(): Promise<Listing[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("listings")
    .select(LISTING_SELECT)
    .eq("status", "published")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return ((data ?? []) as ListingRow[]).map(mapListing);
}

/** A single listing by id. Returns null when not found or not visible (RLS). */
export async function fetchListingById(id: string): Promise<Listing | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("listings")
    .select(LISTING_SELECT)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;

  const listing = mapListing(data as ListingRow);

  // Owner profile is only readable by authenticated users (RLS + grants).
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("id, full_name, avatar_url")
      .eq("id", listing.ownerId)
      .maybeSingle();
    listing.owner = mapOwner(profile as ProfileRow | null) ?? undefined;
  }

  return listing;
}

/**
 * Rental requests relevant to the signed-in user: ones they made as renter
 * AND ones on listings they own. No explicit filter is applied — the
 * rental_requests_select RLS policy already scopes rows to exactly
 * `renter_id = auth.uid() OR listing.owner_id = auth.uid()`.
 */
export async function fetchMyRequests(): Promise<RentalRequestItem[]> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("rental_requests")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return enrichRequests((data ?? []) as RequestRow[]);
}

/**
 * All listings owned by the signed-in user, including archived ones.
 * RLS already restricts rows to owner_id = auth.uid().
 */
export async function fetchMyListings(): Promise<Listing[]> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("listings")
    .select(LISTING_SELECT)
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return ((data ?? []) as ListingRow[]).map(mapListing);
}

/** A single request by id (visible to its renter or the listing owner). */
export async function fetchRequestById(id: string): Promise<RentalRequestItem | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("rental_requests")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const [item] = await enrichRequests([data as RequestRow]);
  return item ?? null;
}
