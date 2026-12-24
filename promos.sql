-- Exécuter UNE fois, après suivi.sql
alter table public.products add column discount int not null default 0 check (discount between 0 and 90);
create table public.client_discounts(user_id uuid primary key references public.profiles on delete cascade, percent int not null check (percent between 0 and 90));
alter table public.client_discounts enable row level security;
revoke all on public.client_discounts from anon, authenticated;
grant select, insert, update on public.client_discounts to authenticated;
create policy cd_read on public.client_discounts for select to authenticated using (user_id=(select auth.uid()) or private.is_admin());
create policy cd_admin on public.client_discounts for all to authenticated using (private.is_admin()) with check (private.is_admin());

-- La meilleure des deux réductions (produit ou client) s'applique, sans cumul
create or replace function public.place_order(p_items jsonb, p_name text, p_phone text, p_area text, p_note text) returns bigint language plpgsql security definer set search_path='' as $$
declare v_items jsonb; v_total int; v_id bigint; v_client int;
begin
 if coalesce(length(trim(p_name)),0) not between 2 and 80 or coalesce(length(trim(p_phone)),0) not between 8 and 20 or length(coalesce(p_area,'')||coalesce(p_note,''))>600 then raise exception 'coordonnees invalides'; end if;
 if jsonb_array_length(p_items) not between 1 and 50 then raise exception 'panier invalide'; end if;
 v_client := coalesce((select percent from public.client_discounts where user_id=auth.uid()),0);
 select jsonb_agg(jsonb_build_object('id',p.id,'name',p.name,'q',x.q,'price',u.price)), sum(u.price*x.q) into v_items, v_total
 from jsonb_to_recordset(p_items) as x(id int,q int) join public.products p on p.id=x.id and p.active
 cross join lateral (select round(p.price*(100-greatest(p.discount,v_client))/100.0)::int as price) u where x.q between 1 and 99;
 if v_items is null or jsonb_array_length(v_items)<>jsonb_array_length(p_items) then raise exception 'article indisponible'; end if;
 insert into public.orders(user_id,items,total,area,note,name,phone) values(auth.uid(),v_items,v_total,p_area,p_note,trim(p_name),trim(p_phone)) returning id into v_id;
 return v_id;
end $$;
