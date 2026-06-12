
-- Roles enum
create type public.app_role as enum ('admin','user');

-- user_roles
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
alter table public.user_roles enable row level security;

create policy "users view own roles"
  on public.user_roles for select
  to authenticated
  using (auth.uid() = user_id);

-- has_role security definer
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- auto-assign admin role on signup for the configured admin email
create or replace function public.handle_new_user_admin()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if lower(new.email) = lower('rjhrmanagement@gmail.com') then
    insert into public.user_roles (user_id, role)
    values (new.id, 'admin')
    on conflict do nothing;
  end if;
  return new;
end;
$$;

create trigger on_auth_user_created_admin
after insert on auth.users
for each row execute function public.handle_new_user_admin();

-- updated_at helper
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- packages
create table public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  tagline text not null default '',
  region text not null default '',
  duration text not null default '',
  image text not null default '',
  map_x numeric,
  map_y numeric,
  highlights text[] not null default '{}',
  overview text not null default '',
  best_time text not null default '',
  itinerary jsonb not null default '[]'::jsonb,
  inclusions text[] not null default '{}',
  exclusions text[] not null default '{}',
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.packages enable row level security;

create policy "public can view published packages"
  on public.packages for select
  using (published = true);

create policy "admins view all packages"
  on public.packages for select
  to authenticated
  using (public.has_role(auth.uid(),'admin'));

create policy "admins insert packages"
  on public.packages for insert
  to authenticated
  with check (public.has_role(auth.uid(),'admin'));

create policy "admins update packages"
  on public.packages for update
  to authenticated
  using (public.has_role(auth.uid(),'admin'));

create policy "admins delete packages"
  on public.packages for delete
  to authenticated
  using (public.has_role(auth.uid(),'admin'));

create trigger packages_touch_updated_at
before update on public.packages
for each row execute function public.touch_updated_at();

create index packages_published_sort_idx on public.packages (published, sort_order);

-- storage bucket
insert into storage.buckets (id, name, public)
values ('package-images','package-images', true)
on conflict (id) do nothing;

create policy "public read package images"
  on storage.objects for select
  using (bucket_id = 'package-images');

create policy "admins upload package images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'package-images' and public.has_role(auth.uid(),'admin'));

create policy "admins update package images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'package-images' and public.has_role(auth.uid(),'admin'));

create policy "admins delete package images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'package-images' and public.has_role(auth.uid(),'admin'));
