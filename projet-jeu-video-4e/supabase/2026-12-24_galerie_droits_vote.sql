-- Mission Labyrinthe — à exécuter une fois dans Supabase > SQL Editor (peut être relancé sans risque).
-- Droits de la fonction de vote (rôle service). Depuis le 30 octobre 2026, Supabase ne les donne plus automatiquement aux nouvelles tables.
grant select on public.galerie_reglages, public.galerie_jeux to service_role;
grant select, insert on public.galerie_votes to service_role;
