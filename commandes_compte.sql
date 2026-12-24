-- Exécuter UNE fois, après session.sql
alter table public.orders add column ref text not null unique default 'MOG-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8));
revoke execute on function public.place_order(jsonb,text,text,text,text) from public, anon, authenticated;
drop function public.commander(jsonb,text,text,text,text,text,text);
create function public.commander(p_items jsonb, p_name text, p_phone text, p_area text, p_note text, p_payment text, p_ref text) returns text language plpgsql security definer set search_path='' as $$
declare v_id bigint; v_ref text;
begin
 if auth.uid() is null or not private.session_valide() then raise exception 'connexion requise'; end if;
 if p_payment='wave' and length(trim(coalesce(p_ref,''))) not between 5 and 60 then raise exception 'reference wave invalide'; end if;
 v_id := public.place_order(p_items,p_name,p_phone,p_area,p_note);
 update public.orders set payment=p_payment, payment_ref=case when p_payment='wave' then trim(p_ref) end where id=v_id returning ref into v_ref;
 return v_ref;
end $$;
revoke execute on function public.commander(jsonb,text,text,text,text,text,text) from public, anon;
grant execute on function public.commander(jsonb,text,text,text,text,text,text) to authenticated;
