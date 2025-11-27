-- Likes table: tracks likes / superlikes / passes between users
create table if not exists public.likes (
  id bigint generated always as identity primary key,
  liked_by uuid not null references auth.users(id) on delete cascade,
  liked_user uuid not null references auth.users(id) on delete cascade,
  type text not null default 'like', -- like | superlike | pass
  created_at timestamptz not null default now()
);

alter table public.likes enable row level security;

create policy "Users can insert their own likes"
on public.likes for insert
with check (auth.uid() = liked_by);

create policy "Users can view likes involving them"
on public.likes for select
using (liked_by = auth.uid() or liked_user = auth.uid());


-- Messages table: conversations between two users
create table if not exists public.messages (
  id bigint generated always as identity primary key,
  sender_id uuid not null references auth.users(id) on delete cascade,
  receiver_id uuid not null references auth.users(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

create policy "Users can send messages as themselves"
on public.messages for insert
with check (auth.uid() = sender_id);

create policy "Users can read conversations they are in"
on public.messages for select
using (sender_id = auth.uid() or receiver_id = auth.uid());


