
-- Set explicit search_path on touch_updated_at
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Remove broad public listing of storage objects; public URLs still work for the public bucket
drop policy if exists "public read package images" on storage.objects;

create policy "admins list package images"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'package-images' and public.has_role(auth.uid(),'admin'));

-- Restrict direct EXECUTE on security definer helpers (RLS still uses them via definer rights)
revoke execute on function public.has_role(uuid, public.app_role) from public, anon, authenticated;
revoke execute on function public.handle_new_user_admin() from public, anon, authenticated;
