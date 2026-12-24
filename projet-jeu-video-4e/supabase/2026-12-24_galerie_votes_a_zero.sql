-- ============================================================
-- Mission Labyrinthe — bouton « Remettre les votes à zéro » (24 décembre 2026)
-- À exécuter UNE FOIS dans Supabase > SQL Editor, après le script de la galerie.
-- N'efface aucun vote : il ajoute seulement la fonction utilisée par le bouton. Peut être relancé sans risque.
-- ============================================================

-- Date de la dernière remise à zéro : les navigateurs qui avaient voté avant peuvent voter de nouveau.
alter table public.galerie_reglages add column if not exists votes_remis_le timestamptz;

-- Réservée à l'enseignant ; renvoie le nombre de voix effacées.
create or replace function public.galerie_votes_a_zero()
returns integer language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if not coalesce(public.is_teacher(), false) then
    raise exception 'Réservé à l''enseignant.' using errcode = '42501';
  end if;
  delete from public.galerie_votes where id is not null;
  get diagnostics n = row_count;
  update public.galerie_reglages set votes_remis_le = now() where id = 1;
  return n;
end $$;
revoke all on function public.galerie_votes_a_zero() from public, anon;
grant execute on function public.galerie_votes_a_zero() to authenticated;
