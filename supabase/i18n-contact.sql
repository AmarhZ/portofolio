-- =====================================================================
-- Versi bahasa Inggris + nomor WhatsApp. Jalankan di Supabase → SQL Editor.
-- Aman dijalankan berulang kali dan tidak mengubah data yang ada.
-- Kolom *_en boleh dikosongkan: website otomatis memakai teks bahasa Indonesia.
-- =====================================================================

-- Profil
alter table public.profile add column if not exists whatsapp text default '';
alter table public.profile add column if not exists profession_en text default '';
alter table public.profile add column if not exists tagline_en text default '';
alter table public.profile add column if not exists summary_en text default '';
alter table public.profile add column if not exists bio_title_en text default '';
alter table public.profile add column if not exists bio_en text default '';
alter table public.profile add column if not exists interests_en text[] default '{}';

-- Pendidikan & pengalaman
alter table public.education add column if not exists major_en text default '';
alter table public.education add column if not exists description_en text default '';
alter table public.experience add column if not exists position_en text default '';
alter table public.experience add column if not exists responsibilities_en text default '';

-- Project
alter table public.projects add column if not exists title_en text default '';
alter table public.projects add column if not exists description_en text default '';
alter table public.projects add column if not exists details_en text default '';
alter table public.projects add column if not exists role_en text default '';

-- Pengaturan website
alter table public.site_settings add column if not exists site_title_en text default '';
alter table public.site_settings add column if not exists meta_description_en text default '';
alter table public.site_settings add column if not exists footer_text_en text default '';
