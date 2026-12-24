-- Exécuter UNE fois : la base refuse aussi les données 1 h 30 après la connexion
create function private.session_valide() returns boolean language sql stable set search_path='' as $$
select coalesce((select max((a->>'timestamp')::bigint) from jsonb_array_elements(auth.jwt()->'amr') a) > extract(epoch from now()) - 5400, false) $$;
grant execute on function private.session_valide() to authenticated;
create policy session_profils on public.profiles as restrictive for all to authenticated using (private.session_valide());
create policy session_commandes on public.orders as restrictive for all to authenticated using (private.session_valide());
create policy session_remises on public.client_discounts as restrictive for all to authenticated using (private.session_valide());
create or replace function private.is_admin() returns boolean language sql security definer stable set search_path='' as $$
select private.session_valide() and exists(select 1 from public.profiles where id=(select auth.uid()) and role='admin') $$;
