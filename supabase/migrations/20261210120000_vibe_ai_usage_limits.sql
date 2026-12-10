create table public.ai_usage(id uuid primary key default gen_random_uuid(),user_id uuid not null references public.profiles(id) on delete cascade,created_at timestamptz not null default now());
create index ai_usage_user_created_idx on public.ai_usage(user_id,created_at desc);
alter table public.ai_usage enable row level security;
