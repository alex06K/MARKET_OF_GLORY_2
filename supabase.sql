-- À exécuter une fois dans Supabase > SQL Editor
create schema if not exists private;
create table public.profiles(id uuid primary key references auth.users on delete cascade, name text, phone text, email text, role text not null default 'client' check (role in ('client','admin')), created_at timestamptz default now());
create table public.prices(id int primary key, price int not null check (price >= 0));
create table public.orders(id bigint generated always as identity primary key, user_id uuid not null default auth.uid() references public.profiles on delete cascade, items jsonb not null, total int not null, area text, note text, status text not null default 'nouvelle' check (status in ('nouvelle','confirmée','livrée','annulée')), created_at timestamptz default now());

create function private.new_user() returns trigger language plpgsql security definer set search_path='' as $$
begin insert into public.profiles(id,name,phone,email) values(new.id,new.raw_user_meta_data->>'name',new.raw_user_meta_data->>'phone',new.email); return new; end $$;
create trigger on_new_user after insert on auth.users for each row execute function private.new_user();
create function private.is_admin() returns boolean language sql security definer stable set search_path='' as $$
select exists(select 1 from public.profiles where id=(select auth.uid()) and role='admin') $$;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.prices enable row level security;
alter table public.orders enable row level security;
revoke all on public.profiles, public.prices, public.orders from anon, authenticated;
grant select on public.prices to anon, authenticated;
grant insert, update on public.prices to authenticated;
grant select on public.profiles to authenticated;
grant update(name,phone) on public.profiles to authenticated;
grant select on public.orders to authenticated;
grant insert(items,total,area,note) on public.orders to authenticated;
grant update(status) on public.orders to authenticated;

create policy p_read on public.profiles for select to authenticated using (id=(select auth.uid()) or private.is_admin());
create policy p_edit on public.profiles for update to authenticated using (id=(select auth.uid())) with check (id=(select auth.uid()));
create policy pr_read on public.prices for select to anon, authenticated using (true);
create policy pr_add on public.prices for insert to authenticated with check (private.is_admin());
create policy pr_edit on public.prices for update to authenticated using (private.is_admin()) with check (private.is_admin());
create policy o_read on public.orders for select to authenticated using (user_id=(select auth.uid()) or private.is_admin());
create policy o_add on public.orders for insert to authenticated with check (user_id=(select auth.uid()));
create policy o_edit on public.orders for update to authenticated using (private.is_admin()) with check (private.is_admin());

-- APRÈS avoir créé votre compte sur le site, devenez admin :
-- update public.profiles set role='admin' where email='votre@email.com';
