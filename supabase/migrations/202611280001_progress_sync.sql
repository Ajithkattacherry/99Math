create table if not exists public.player_progress_devices (
  user_id uuid not null references auth.users (id) on delete cascade,
  device_id text not null check (length(device_id) between 1 and 100),
  progress jsonb not null check (jsonb_typeof(progress) = 'object'),
  updated_at timestamptz not null default now(),
  primary key (user_id, device_id)
);

create table if not exists public.player_progress_resets (
  user_id uuid primary key references auth.users (id) on delete cascade,
  reset_at timestamptz not null
);

alter table public.player_progress_devices enable row level security;
alter table public.player_progress_resets enable row level security;

grant select, insert, update, delete
  on public.player_progress_devices to authenticated;
grant select, insert, update, delete
  on public.player_progress_resets to authenticated;

drop policy if exists "Users manage their own device progress"
  on public.player_progress_devices;
create policy "Users manage their own device progress"
  on public.player_progress_devices
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users manage their own reset marker"
  on public.player_progress_resets;
create policy "Users manage their own reset marker"
  on public.player_progress_resets
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
