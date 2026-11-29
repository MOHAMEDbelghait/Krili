-- Krili Phase 3.2 — initial marketplace schema
-- Tables: profiles, categories, listings, rental_requests
-- Includes: constraints, indexes, profile-creation trigger, RLS policies, category seed.
-- Idempotent where practical; safe to run once via `supabase db push` or the SQL editor.

-- ============================================================
-- Tables
-- ============================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  category_id uuid not null references public.categories (id),
  title text not null,
  description text not null,
  daily_price numeric(10, 2) not null check (daily_price > 0),
  city text not null,
  image_url text,
  status text not null default 'published'
    check (status in ('published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists listings_owner_id_idx on public.listings (owner_id);
create index if not exists listings_category_id_idx on public.listings (category_id);
create index if not exists listings_status_idx on public.listings (status);

create table if not exists public.rental_requests (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  renter_id uuid not null references public.profiles (id) on delete cascade,
  start_date date not null,
  end_date date not null,
  price_per_day numeric(10, 2) not null check (price_per_day > 0),
  total_price numeric(10, 2) not null check (total_price > 0),
  status text not null default 'pending'
    check (status in ('pending', 'accepted', 'rejected', 'completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (end_date > start_date)
);

create index if not exists rental_requests_listing_id_idx
  on public.rental_requests (listing_id);
create index if not exists rental_requests_renter_id_idx
  on public.rental_requests (renter_id);

-- ============================================================
-- updated_at maintenance
-- ============================================================

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists listings_set_updated_at on public.listings;
create trigger listings_set_updated_at
  before update on public.listings
  for each row execute function public.set_updated_at();

drop trigger if exists rental_requests_set_updated_at on public.rental_requests;
create trigger rental_requests_set_updated_at
  before update on public.rental_requests
  for each row execute function public.set_updated_at();

-- ============================================================
-- rental_requests guard
-- Enforces rules that cannot be expressed as CHECK constraints:
--   * renter cannot be the listing owner
--   * listing_id, renter_id, dates and price snapshots are immutable
--   * status transitions follow the demo lifecycle:
--       pending -> accepted | rejected,  accepted -> completed
-- ============================================================

create or replace function public.rental_requests_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_listing_id uuid;
  v_owner_id uuid;
begin
  v_listing_id := case
    when tg_op = 'INSERT' then new.listing_id
    else old.listing_id
  end;

  select l.owner_id into v_owner_id
  from public.listings l
  where l.id = v_listing_id;

  if new.renter_id = v_owner_id then
    raise exception 'Renter cannot request their own listing';
  end if;

  if tg_op = 'UPDATE' then
    if new.listing_id is distinct from old.listing_id
       or new.renter_id is distinct from old.renter_id
       or new.start_date is distinct from old.start_date
       or new.end_date is distinct from old.end_date
       or new.price_per_day is distinct from old.price_per_day
       or new.total_price is distinct from old.total_price then
      raise exception 'Rental request details and price snapshots are immutable';
    end if;

    if new.status is distinct from old.status
       and not (
         (old.status = 'pending' and new.status in ('accepted', 'rejected'))
         or (old.status = 'accepted' and new.status = 'completed')
       ) then
      raise exception 'Invalid rental request status transition: % -> %',
        old.status, new.status;
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists rental_requests_guard on public.rental_requests;
create trigger rental_requests_guard
  before insert or update on public.rental_requests
  for each row execute function public.rental_requests_guard();

-- ============================================================
-- Automatic profile creation on signup
-- security definer so it can write to public.profiles regardless of RLS.
-- search_path is pinned to prevent search_path hijacking.
-- ============================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data ->> 'full_name',
      new.raw_user_meta_data ->> 'name',
      ''
    )
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- Row Level Security
-- ============================================================

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.listings enable row level security;
alter table public.rental_requests enable row level security;

-- profiles: authenticated users can read; users can update only their own row.
-- Inserts happen only via the handle_new_user trigger (security definer).
create policy "profiles_select_authenticated"
  on public.profiles for select
  to authenticated
  using (true);

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- categories: public read-only (needed by anonymous Explore browsing).
-- No write policies => writes denied for everyone.
create policy "categories_select_public"
  on public.categories for select
  to public
  using (true);

-- listings: published listings are publicly readable; owners see all their
-- own listings. Owners manage only their own rows.
create policy "listings_select"
  on public.listings for select
  to public
  using (status = 'published' or owner_id = auth.uid());

create policy "listings_insert_own"
  on public.listings for insert
  to authenticated
  with check (owner_id = auth.uid());

create policy "listings_update_own"
  on public.listings for update
  to authenticated
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

create policy "listings_delete_own"
  on public.listings for delete
  to authenticated
  using (owner_id = auth.uid());

-- rental_requests:
--   * renters create pending requests on other people's published listings
--   * renters read their own requests; owners read requests on their listings
--   * only the listing owner can update (accept/reject); the guard trigger
--     keeps renter, listing, dates and price snapshots immutable
create policy "rental_requests_select"
  on public.rental_requests for select
  to authenticated
  using (
    renter_id = auth.uid()
    or exists (
      select 1 from public.listings l
      where l.id = rental_requests.listing_id
        and l.owner_id = auth.uid()
    )
  );

create policy "rental_requests_insert"
  on public.rental_requests for insert
  to authenticated
  with check (
    renter_id = auth.uid()
    and status = 'pending'
    and exists (
      select 1 from public.listings l
      where l.id = rental_requests.listing_id
        and l.status = 'published'
        and l.owner_id <> auth.uid()
    )
  );

create policy "rental_requests_update_owner"
  on public.rental_requests for update
  to authenticated
  using (
    exists (
      select 1 from public.listings l
      where l.id = rental_requests.listing_id
        and l.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.listings l
      where l.id = rental_requests.listing_id
        and l.owner_id = auth.uid()
    )
  );

-- No delete policy on rental_requests: requests cannot be deleted via the API.

-- ============================================================
-- Table privileges
-- RLS policies restrict rows; these grants restrict which operations
-- each role may attempt at all. Keep them in sync with the policies.
-- ============================================================

grant usage on schema public to anon, authenticated;

-- categories: public read (matches categories_select_public)
grant select on public.categories to anon, authenticated;

-- listings: anonymous can read published rows; authenticated can also write
grant select on public.listings to anon;
grant select, insert, update, delete on public.listings to authenticated;

-- profiles: authenticated read/update own row; inserts only via trigger
grant select, update on public.profiles to authenticated;

-- rental_requests: authenticated create/read/update; no delete
grant select, insert, update on public.rental_requests to authenticated;

-- ============================================================
-- Seed categories (idempotent)
-- ============================================================

insert into public.categories (name, slug) values
  ('Photography', 'photography'),
  ('Tools & Equipment', 'tools'),
  ('Event Equipment', 'events')
on conflict (slug) do nothing;
