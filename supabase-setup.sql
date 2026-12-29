-- ============================================================
-- Sameer Khan Portfolio — Supabase setup for admin image uploads
-- Run this ONCE in your Supabase Dashboard:
--   SQL Editor → New query → paste this file → Run
--
-- What it does:
--   1. Adds an icon_url column to the skills table (if missing).
--   2. Creates two public storage buckets:
--        project-images  (project screenshots)
--        skill-icons     (skill icons)
--   3. Sets storage policies:
--        - Anyone can READ files (public portfolio display).
--        - Only signed-in (authenticated) users can upload,
--          replace, or delete files. Since only you have an
--          admin account, only you can modify images.
--      No service-role key is used anywhere in the frontend.
-- ============================================================

-- 1. Skill icon column ----------------------------------------
alter table public.skills
  add column if not exists icon_url text;

-- 2. Storage buckets (public read, size/type limits) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'project-images',
    'project-images',
    true,
    5242880, -- 5 MB
    array['image/png', 'image/jpeg', 'image/webp']
  ),
  (
    'skill-icons',
    'skill-icons',
    true,
    1048576, -- 1 MB
    array['image/svg+xml', 'image/png', 'image/webp']
  )
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- 3. Storage policies ------------------------------------------
-- Public read for both buckets
drop policy if exists "Public read project images" on storage.objects;
create policy "Public read project images"
  on storage.objects for select
  to public
  using (bucket_id = 'project-images');

drop policy if exists "Public read skill icons" on storage.objects;
create policy "Public read skill icons"
  on storage.objects for select
  to public
  using (bucket_id = 'skill-icons');

-- Authenticated admin can upload / replace / delete
drop policy if exists "Admin upload project images" on storage.objects;
create policy "Admin upload project images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'project-images');

drop policy if exists "Admin update project images" on storage.objects;
create policy "Admin update project images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'project-images')
  with check (bucket_id = 'project-images');

drop policy if exists "Admin delete project images" on storage.objects;
create policy "Admin delete project images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'project-images');

drop policy if exists "Admin upload skill icons" on storage.objects;
create policy "Admin upload skill icons"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'skill-icons');

drop policy if exists "Admin update skill icons" on storage.objects;
create policy "Admin update skill icons"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'skill-icons')
  with check (bucket_id = 'skill-icons');

drop policy if exists "Admin delete skill icons" on storage.objects;
create policy "Admin delete skill icons"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'skill-icons');

-- ============================================================
-- OPTIONAL extra security: restrict uploads to YOUR email only.
-- If you ever create other user accounts in this Supabase
-- project, replace the "to authenticated" policies above with
-- versions that also check your admin email, for example:
--
--   with check (
--     bucket_id = 'project-images'
--     and (auth.jwt() ->> 'email') = 'your-admin-login-email'
--   )
-- ============================================================
