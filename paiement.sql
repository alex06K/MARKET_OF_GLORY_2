-- Exécuter UNE fois, après promos.sql
alter table public.orders add column payment text not null default 'livraison' check (payment in ('livraison','wave')), add column payment_ref text, add column paid boolean not null default false;
grant update(paid) on public.orders to authenticated;

create function public.commander(p_items jsonb, p_name text, p_phone text, p_area text, p_note text, p_payment text, p_ref text) returns bigint language plpgsql security definer set search_path='' as $$
declare v_id bigint;
begin
 if p_payment='wave' and length(trim(coalesce(p_ref,''))) not between 5 and 60 then raise exception 'reference wave invalide'; end if;
 v_id := public.place_order(p_items,p_name,p_phone,p_area,p_note);
 update public.orders set payment=p_payment, payment_ref=case when p_payment='wave' then trim(p_ref) end where id=v_id;
 return v_id;
end $$;
revoke execute on function public.commander from public;
grant execute on function public.commander to anon, authenticated;
