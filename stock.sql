-- Gestion du stock. Exécuter UNE fois dans Supabase > SQL Editor.
-- stock vide (null) = quantité non suivie ; 0 = rupture de stock.
alter table public.products add column stock int check (stock >= 0);

create function private.stock() returns trigger language plpgsql security definer set search_path='' as $$
declare i jsonb; v_items jsonb := '[]';
begin
 if tg_op='INSERT' then
  -- Nouvelle commande : on retire les quantités (« st » marque les articles décomptés)
  for i in select e from jsonb_array_elements(new.items) e order by (e->>'id')::int loop
   update public.products set stock=stock-(i->>'q')::int where id=(i->>'id')::int and stock>=(i->>'q')::int;
   if found then i := i || '{"st":true}';
   elsif exists(select 1 from public.products where id=(i->>'id')::int and stock is not null) then
    raise exception 'stock insuffisant : %', i->>'name';
   end if;
   v_items := v_items || jsonb_build_array(i);
  end loop;
  new.items := v_items;
  return new;
 end if;
 if tg_op='DELETE' then
  -- Commande supprimée avant livraison : les articles reviennent en stock
  if old.status not in ('annulée','livrée') then
   update public.products p set stock=p.stock+(e->>'q')::int from jsonb_array_elements(old.items) e where e ? 'st' and p.id=(e->>'id')::int;
  end if;
  return old;
 end if;
 if old.status<>'annulée' and new.status='annulée' then
  update public.products p set stock=p.stock+(e->>'q')::int from jsonb_array_elements(old.items) e where e ? 'st' and p.id=(e->>'id')::int;
 elsif old.status='annulée' and new.status<>'annulée' then
  for i in select e from jsonb_array_elements(old.items) e where e ? 'st' order by (e->>'id')::int loop
   update public.products set stock=stock-(i->>'q')::int where id=(i->>'id')::int and (stock is null or stock>=(i->>'q')::int);
   if not found and exists(select 1 from public.products where id=(i->>'id')::int) then raise exception 'stock insuffisant : %', i->>'name'; end if;
  end loop;
 end if;
 return new;
end $$;
create trigger stock before insert or delete or update of status on public.orders for each row execute function private.stock();

-- Facultatif : donner 10 exemplaires à tous les articles (retirez les deux tirets pour l'utiliser)
-- update public.products set stock=10;
