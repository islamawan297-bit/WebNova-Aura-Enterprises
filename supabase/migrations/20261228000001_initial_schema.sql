-- WebNova Aura Enterprises — Initial Schema & RLS Policies
-- Tables: profiles, site_settings, page_content, services, portfolio_projects, faqs, enquiries, seo_settings

create extension if not exists "pgcrypto";

-- 1. Updated-at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 2. Profiles table (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'admin' check (role in ('admin', 'editor')),
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Helper function to check active admin authorization safely under RLS
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
      and is_active = true
  );
$$;

-- 3. Site Settings (singleton / key-backed)
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  site_key text not null unique default 'primary' check (site_key = 'primary'),
  site_name text not null,
  tagline text not null,
  contact_email text not null,
  contact_phone text not null,
  contact_location text not null,
  social_links jsonb not null default '{}'::jsonb,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger set_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- 4. Page Content
create table if not exists public.page_content (
  id uuid primary key default gen_random_uuid(),
  page_slug text not null unique check (page_slug ~ '^[a-z0-9-]+$'),
  hero_eyebrow text not null,
  hero_title text not null,
  hero_subtitle text not null,
  body_sections jsonb not null default '{}'::jsonb,
  is_published boolean not null default true,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_page_content_slug_published
  on public.page_content (page_slug, is_published);

create trigger set_page_content_updated_at
  before update on public.page_content
  for each row execute function public.set_updated_at();

-- 5. Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null,
  short_description text not null,
  description text not null,
  icon_key text not null default 'building' check (icon_key in ('building', 'rocket', 'shopping-bag', 'refresh')),
  deliverables jsonb not null default '[]'::jsonb,
  cta_label text not null default 'Request Quote',
  cta_href text not null default '/contact',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_services_published_order
  on public.services (is_published, sort_order asc);

create trigger set_services_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

-- 6. Portfolio Projects
create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null,
  category text not null,
  badge_label text not null default 'Demo Concept — Not a Client Project',
  summary text not null,
  highlights jsonb not null default '[]'::jsonb,
  tech_stack jsonb not null default '[]'::jsonb,
  mockup_variant text not null default 'agency' check (mockup_variant in ('real-estate', 'ecommerce', 'agency')),
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_portfolio_published_order
  on public.portfolio_projects (is_published, sort_order asc);

create trigger set_portfolio_projects_updated_at
  before update on public.portfolio_projects
  for each row execute function public.set_updated_at();

-- 7. FAQs
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_faqs_published_order
  on public.faqs (is_published, sort_order asc);

create trigger set_faqs_updated_at
  before update on public.faqs
  for each row execute function public.set_updated_at();

-- 8. Enquiries (Private — never readable by public visitors)
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 2),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  project_type text not null check (char_length(trim(project_type)) >= 2),
  message text not null check (char_length(trim(message)) >= 20),
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  admin_notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_enquiries_status_created
  on public.enquiries (status, created_at desc);

create trigger set_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.set_updated_at();

-- 9. SEO Settings
create table if not exists public.seo_settings (
  id uuid primary key default gen_random_uuid(),
  page_slug text not null unique check (page_slug ~ '^[a-z0-9-]+$'),
  meta_title text not null,
  meta_description text not null,
  og_title text,
  og_description text,
  no_index boolean not null default false,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_seo_settings_slug
  on public.seo_settings (page_slug);

create trigger set_seo_settings_updated_at
  before update on public.seo_settings
  for each row execute function public.set_updated_at();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.page_content enable row level security;
alter table public.services enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.faqs enable row level security;
alter table public.enquiries enable row level security;
alter table public.seo_settings enable row level security;

-- profiles: users can view their own profile; active admins can manage all profiles
create policy "Users can view own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

create policy "Admins can manage profiles"
  on public.profiles for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- site_settings: public read; admin write
create policy "Public can read site settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

create policy "Admins can manage site settings"
  on public.site_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- page_content: public read published only; admin full access
create policy "Public can read published page content"
  on public.page_content for select
  to anon, authenticated
  using (is_published = true);

create policy "Admins can manage all page content"
  on public.page_content for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- services: public read published only; admin full access
create policy "Public can read published services"
  on public.services for select
  to anon, authenticated
  using (is_published = true);

create policy "Admins can manage all services"
  on public.services for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- portfolio_projects: public read published only; admin full access
create policy "Public can read published portfolio projects"
  on public.portfolio_projects for select
  to anon, authenticated
  using (is_published = true);

create policy "Admins can manage all portfolio projects"
  on public.portfolio_projects for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- faqs: public read published only; admin full access
create policy "Public can read published faqs"
  on public.faqs for select
  to anon, authenticated
  using (is_published = true);

create policy "Admins can manage all faqs"
  on public.faqs for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- enquiries: public can insert new enquiries; ONLY admins can read/update/delete
create policy "Public can submit new enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (status = 'new' and admin_notes is null);

create policy "Admins can read and manage enquiries"
  on public.enquiries for select
  to authenticated
  using (public.is_admin());

create policy "Admins can update enquiries"
  on public.enquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete enquiries"
  on public.enquiries for delete
  to authenticated
  using (public.is_admin());

-- seo_settings: public read; admin write
create policy "Public can read seo settings"
  on public.seo_settings for select
  to anon, authenticated
  using (true);

create policy "Admins can manage seo settings"
  on public.seo_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
