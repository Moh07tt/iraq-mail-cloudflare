-- Starter schema only. Apply after reviewing in a non-production Supabase project.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

-- Public keys are public material. Never store plaintext private keys here.
create table if not exists public.user_public_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  fingerprint text not null,
  armored_public_key text not null,
  algorithm text not null,
  created_at timestamptz not null default now(),
  revoked_at timestamptz,
  unique(user_id, fingerprint)
);

-- Recovery blob is ciphertext only. Recovery secret must never be stored in this table.
create table if not exists public.encrypted_key_backups (
  user_id uuid primary key references auth.users(id) on delete cascade,
  ciphertext text not null,
  kdf_salt text not null,
  kdf_parameters jsonb not null,
  format_version integer not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.user_public_keys enable row level security;
alter table public.encrypted_key_backups enable row level security;

create policy "profiles_select_self" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "profiles_update_self" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "public_keys_read_authenticated" on public.user_public_keys for select to authenticated using (true);
create policy "public_keys_insert_self" on public.user_public_keys for insert to authenticated with check (auth.uid() = user_id);
create policy "public_keys_update_self" on public.user_public_keys for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "key_backup_select_self" on public.encrypted_key_backups for select to authenticated using (auth.uid() = user_id);
create policy "key_backup_insert_self" on public.encrypted_key_backups for insert to authenticated with check (auth.uid() = user_id);
create policy "key_backup_update_self" on public.encrypted_key_backups for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
