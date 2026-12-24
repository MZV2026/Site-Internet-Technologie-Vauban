-- ============================================================
-- Mission Labyrinthe — galerie des jeux et vote (15 décembre 2026)
-- À exécuter UNE FOIS dans Supabase > SQL Editor (après les scripts du 9 et du 10 décembre).
-- Ne touche à aucune table existante. Peut être relancé sans risque.
-- ============================================================

-- 1. Les jeux déposés : un par binôme (l'identifiant est celui du projet).
create table if not exists public.galerie_jeux (
  project_id  uuid primary key references public.projects(id) on delete cascade,
  nom         text not null check (char_length(nom) between 1 and 80),   -- nom du projet sur le site
  classe      text not null check (char_length(classe) between 1 and 20),
  fichier     text not null,                                            -- chemin dans le stockage « galerie »
  taille      integer,
  statut      text not null default 'en_attente' check (statut in ('en_attente','publie','refuse')),
  remarque    text check (remarque is null or char_length(remarque) <= 300),
  depose_le   timestamptz not null default now(),
  modere_le   timestamptz
);
alter table public.galerie_jeux enable row level security;
revoke all on public.galerie_jeux from anon, authenticated;
grant select on public.galerie_jeux to anon, authenticated;
grant insert, update on public.galerie_jeux to authenticated;

drop policy if exists galerie_jeux_lecture on public.galerie_jeux;
drop policy if exists galerie_jeux_lecture_public on public.galerie_jeux;
drop policy if exists galerie_jeux_depot on public.galerie_jeux;
drop policy if exists galerie_jeux_redepot on public.galerie_jeux;
drop policy if exists galerie_jeux_moderation on public.galerie_jeux;

-- Les visiteurs voient les jeux publiés ; le binôme voit le sien ; l'enseignant voit tout.
create policy galerie_jeux_lecture_public on public.galerie_jeux for select to anon
  using (statut = 'publie');
create policy galerie_jeux_lecture on public.galerie_jeux for select to authenticated
  using (statut = 'publie' or project_id = auth.uid() or public.is_teacher());

-- Le binôme dépose SON jeu, toujours « en attente », sous le nom de SON projet.
create policy galerie_jeux_depot on public.galerie_jeux for insert to authenticated
  with check (project_id = auth.uid() and statut = 'en_attente'
              and nom = (select p.project_name from public.projects p where p.id = auth.uid())
              and fichier like auth.uid()::text || '/%');

-- Un nouveau dépôt par le binôme repasse « en attente » (le professeur revalide).
create policy galerie_jeux_redepot on public.galerie_jeux for update to authenticated
  using (project_id = auth.uid())
  with check (project_id = auth.uid() and statut = 'en_attente'
              and nom = (select p.project_name from public.projects p where p.id = auth.uid())
              and fichier like auth.uid()::text || '/%');

-- L'enseignant publie, refuse ou corrige la classe.
create policy galerie_jeux_moderation on public.galerie_jeux for update to authenticated
  using (public.is_teacher()) with check (public.is_teacher());

-- 2. Les réglages du vote (une seule ligne).
create table if not exists public.galerie_reglages (
  id                 int primary key default 1 check (id = 1),
  vote_ouvert        boolean not null default false,
  resultats_visibles boolean not null default false,
  modifie_le         timestamptz not null default now()
);
insert into public.galerie_reglages (id) values (1) on conflict (id) do nothing;
alter table public.galerie_reglages enable row level security;
revoke all on public.galerie_reglages from anon, authenticated;
grant select on public.galerie_reglages to anon, authenticated;
grant update on public.galerie_reglages to authenticated;
drop policy if exists galerie_reglages_lecture on public.galerie_reglages;
drop policy if exists galerie_reglages_enseignant on public.galerie_reglages;
create policy galerie_reglages_lecture on public.galerie_reglages for select to anon, authenticated using (true);
create policy galerie_reglages_enseignant on public.galerie_reglages for update to authenticated
  using (public.is_teacher()) with check (public.is_teacher());

-- 3. Les votes : écrits UNIQUEMENT par la fonction « galerie-vote » (rôle service).
--    jeton = identifiant tiré au hasard et gardé par le navigateur du votant (une voix par navigateur) ;
--    ip_empreinte = empreinte brouillée (HMAC) de l'adresse IP, jamais l'adresse elle-même.
create table if not exists public.galerie_votes (
  id           bigint generated always as identity primary key,
  jeu          uuid not null references public.galerie_jeux(project_id) on delete cascade,
  jeton        uuid not null unique,
  ip_empreinte text not null,
  vote_le      timestamptz not null default now()
);
create index if not exists galerie_votes_ip_idx on public.galerie_votes (ip_empreinte, vote_le);
alter table public.galerie_votes enable row level security;
revoke all on public.galerie_votes from anon, authenticated;
-- aucune politique : ni les visiteurs ni les élèves ne lisent ou n'écrivent cette table.

-- Droits de la fonction de vote (rôle service). Depuis le 30 octobre 2026, Supabase ne les donne plus automatiquement aux nouvelles tables.
grant select on public.galerie_reglages, public.galerie_jeux to service_role;
grant select, insert on public.galerie_votes to service_role;

-- 4. Résultats : visibles par tous seulement quand l'enseignant les affiche ; toujours visibles pour l'enseignant.
create or replace function public.galerie_resultats()
returns table (jeu uuid, nom text, classe text, voix bigint)
language sql security definer set search_path = public stable as $$
  select j.project_id, j.nom, j.classe, count(v.id)
  from public.galerie_jeux j left join public.galerie_votes v on v.jeu = j.project_id
  where j.statut = 'publie'
    and ((select resultats_visibles from public.galerie_reglages where id = 1) or public.is_teacher())
  group by j.project_id, j.nom, j.classe
  order by count(v.id) desc, j.nom;
$$;
revoke all on function public.galerie_resultats() from public;
grant execute on function public.galerie_resultats() to anon, authenticated;

-- 5. Stockage des fichiers .sb3 : dossier « galerie », lecture publique, 20 Mo au plus,
--    chaque binôme n'écrit que dans son propre dossier (son identifiant).
insert into storage.buckets (id, name, public, file_size_limit)
values ('galerie', 'galerie', true, 20971520)
on conflict (id) do update set public = true, file_size_limit = 20971520;

drop policy if exists galerie_fichiers_depot on storage.objects;
drop policy if exists galerie_fichiers_remplacement on storage.objects;
drop policy if exists galerie_fichiers_lecture_proprietaire on storage.objects;
create policy galerie_fichiers_depot on storage.objects for insert to authenticated
  with check (bucket_id = 'galerie' and (storage.foldername(name))[1] = auth.uid()::text);
create policy galerie_fichiers_remplacement on storage.objects for update to authenticated
  using (bucket_id = 'galerie' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'galerie' and (storage.foldername(name))[1] = auth.uid()::text);
create policy galerie_fichiers_lecture_proprietaire on storage.objects for select to authenticated
  using (bucket_id = 'galerie' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_teacher()));

-- ============================================================
-- VÉRIFICATION (à lancer seule) : doit afficher les 3 tables
-- select table_name from information_schema.tables where table_schema='public' and table_name like 'galerie%';
-- ============================================================
