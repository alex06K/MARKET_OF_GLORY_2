-- Exécuter UNE fois, après mise_a_jour.sql
alter table public.orders drop constraint orders_status_check;
alter table public.orders add constraint orders_status_check check (status in ('nouvelle','confirmée','en préparation','en livraison','livrée','annulée'));
alter table public.orders add column history jsonb not null default '{}';
create function private.suivi() returns trigger language plpgsql set search_path='' as $$
begin new.history = new.history || jsonb_build_object(new.status, now()); return new; end $$;
create trigger suivi before insert or update of status on public.orders for each row execute function private.suivi();

-- Le client peut annuler sa commande tant qu'elle n'est pas confirmée
create function public.cancel_order(p_id bigint) returns void language plpgsql security definer set search_path='' as $$
begin
 update public.orders set status='annulée' where id=p_id and user_id=auth.uid() and status='nouvelle';
 if not found then raise exception 'annulation impossible'; end if;
end $$;
revoke execute on function public.cancel_order from public, anon;
grant execute on function public.cancel_order to authenticated;
