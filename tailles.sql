-- Tailles et couleurs. Exécuter UNE fois dans Supabase > SQL Editor, APRÈS stock.sql.
begin;

do $$ begin
 if to_regprocedure('private.stock()') is null then raise exception 'Exécutez d''abord stock.sql'; end if;
end $$;

-- Liste des choix d'un article : [{"taille":"42","couleur":"Noir","stock":3}, …]
-- null = article sans choix ; stock absent ou null = quantité non suivie.
alter table public.products add column variants jsonb check (jsonb_typeof(variants)='array');

-- Le stock total de l'article est calculé à partir de ses tailles / couleurs
create function private.total_variantes() returns trigger language plpgsql set search_path='' as $$
begin
 if new.variants='[]'::jsonb then new.variants:=null; end if;
 if new.variants is not null then
  if exists(select 1 from jsonb_array_elements(new.variants) v where (v->>'stock')::int<0) then raise exception 'stock négatif'; end if;
  select case when bool_or(v->>'stock' is null) then null else sum((v->>'stock')::int) end
   into new.stock from jsonb_array_elements(new.variants) v;
 end if;
 return new;
end $$;
create trigger total_variantes before insert or update of variants, stock on public.products for each row execute function private.total_variantes();

-- Retire (n<0) ou remet (n>0) des exemplaires. Renvoie true si une quantité suivie a changé.
create function private.bouger(i jsonb, n int) returns boolean language plpgsql security definer set search_path='' as $$
declare p public.products; pos int; q int;
begin
 select * into p from public.products where id=(i->>'id')::int for update;
 if not found then return false; end if;
 if p.variants is null then
  if p.stock is null then return false; end if;
  if p.stock+n<0 then raise exception 'stock insuffisant : %', i->>'name'; end if;
  update public.products set stock=stock+n where id=p.id;
  return true;
 end if;
 select t.o-1, (t.v->>'stock')::int into pos, q from jsonb_array_elements(p.variants) with ordinality t(v,o)
  where coalesce(t.v->>'taille','')=coalesce(i->>'taille','') and coalesce(t.v->>'couleur','')=coalesce(i->>'couleur','') limit 1;
 if pos is null then
  -- Choix retiré depuis la commande (ou commande plus ancienne que les tailles)
  if n<0 and (i ? 'taille' or i ? 'couleur') then raise exception 'stock insuffisant : %', i->>'name'; end if;
  return false;
 end if;
 if q is null then return false; end if;
 if q+n<0 then raise exception 'stock insuffisant : %', i->>'name'; end if;
 update public.products set variants=jsonb_set(variants,array[pos::text,'stock'],to_jsonb(q+n)) where id=p.id;
 return true;
end $$;
revoke execute on function private.bouger(jsonb,int) from public;

create or replace function private.stock() returns trigger language plpgsql security definer set search_path='' as $$
declare i jsonb; v_items jsonb := '[]';
begin
 if tg_op='INSERT' then
  for i in select e from jsonb_array_elements(new.items) e order by (e->>'id')::int loop
   if private.bouger(i, -(i->>'q')::int) then i := i || '{"st":true}'; end if;
   v_items := v_items || jsonb_build_array(i);
  end loop;
  new.items := v_items;
  return new;
 end if;
 if tg_op='DELETE' then
  if old.status not in ('annulée','livrée') then
   for i in select e from jsonb_array_elements(old.items) e where e ? 'st' order by (e->>'id')::int loop
    perform private.bouger(i, (i->>'q')::int);
   end loop;
  end if;
  return old;
 end if;
 if (old.status='annulée') <> (new.status='annulée') then
  for i in select e from jsonb_array_elements(old.items) e where e ? 'st' order by (e->>'id')::int loop
   perform private.bouger(i, case when new.status='annulée' then 1 else -1 end * (i->>'q')::int);
  end loop;
 end if;
 return new;
end $$;

-- La commande enregistre la taille et la couleur, après avoir vérifié qu'elles existent
create or replace function public.place_order(p_items jsonb, p_name text, p_phone text, p_area text, p_note text) returns bigint language plpgsql security definer set search_path='' as $$
declare v_items jsonb; v_total int; v_id bigint; v_client int;
begin
 if coalesce(length(trim(p_name)),0) not between 2 and 80 or coalesce(length(trim(p_phone)),0) not between 8 and 20 or length(coalesce(p_area,'')||coalesce(p_note,''))>600 then raise exception 'coordonnees invalides'; end if;
 if jsonb_array_length(p_items) not between 1 and 50 then raise exception 'panier invalide'; end if;
 v_client := coalesce((select percent from public.client_discounts where user_id=auth.uid()),0);
 select jsonb_agg(jsonb_build_object('id',p.id,'name',p.name,'q',x.q,'price',u.price)
   || case when p.variants is null then '{}'::jsonb else jsonb_strip_nulls(jsonb_build_object('taille',nullif(x.taille,''),'couleur',nullif(x.couleur,''))) end),
   sum(u.price*x.q) into v_items, v_total
 from jsonb_to_recordset(p_items) as x(id int,q int,taille text,couleur text) join public.products p on p.id=x.id and p.active
 cross join lateral (select round(p.price*(100-greatest(p.discount,v_client))/100.0)::int as price) u
 where x.q between 1 and 99 and (p.variants is null or exists(select 1 from jsonb_array_elements(p.variants) v
   where coalesce(v->>'taille','')=coalesce(x.taille,'') and coalesce(v->>'couleur','')=coalesce(x.couleur,'')));
 if v_items is null or jsonb_array_length(v_items)<>jsonb_array_length(p_items) then raise exception 'article indisponible'; end if;
 insert into public.orders(user_id,items,total,area,note,name,phone) values(auth.uid(),v_items,v_total,p_area,p_note,trim(p_name),trim(p_phone)) returning id into v_id;
 return v_id;
end $$;

commit;
