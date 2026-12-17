-- ============================================================
-- Mission Labyrinthe — validations réservées aux enseignants
-- À exécuter UNE FOIS dans Supabase > SQL Editor.
-- Prérequis déjà en place : table public.projects (id = auth.uid() du binôme)
-- et fonction public.is_teacher().
-- ============================================================

-- 0. Vérification préalable : le type de projects.id doit être uuid.
--    select data_type from information_schema.columns
--    where table_schema='public' and table_name='projects' and column_name='id';

-- 1. Table des validations : une ligne par projet et par étape.
create table if not exists public.project_approvals (
  project_id        uuid        not null references public.projects(id) on delete cascade,
  stage             text        not null check (stage in ('planning','functions','final')),
  status            text        not null check (status in ('approved','todo')),
  note              text        check (note is null or char_length(note) <= 300),
  plan_submitted_at timestamptz,             -- date de la soumission du planning validée
  decided_by        uuid        not null default auth.uid(),
  decided_at        timestamptz not null default now(),
  primary key (project_id, stage)
);

-- 2. Droits : on part de zéro, puis on n'ouvre que le nécessaire.
alter table public.project_approvals enable row level security;
revoke all on public.project_approvals from anon, authenticated;
grant select, insert, update on public.project_approvals to authenticated;

drop policy if exists approvals_select on public.project_approvals;
drop policy if exists approvals_insert_teacher on public.project_approvals;
drop policy if exists approvals_update_teacher on public.project_approvals;

-- Lecture : le binôme lit SES validations, l'enseignant lit tout.
create policy approvals_select on public.project_approvals
  for select to authenticated
  using (project_id = auth.uid() or public.is_teacher());

-- Écriture : uniquement un enseignant autorisé, qui signe sa décision.
create policy approvals_insert_teacher on public.project_approvals
  for insert to authenticated
  with check (public.is_teacher() and decided_by = auth.uid());

create policy approvals_update_teacher on public.project_approvals
  for update to authenticated
  using (public.is_teacher())
  with check (public.is_teacher() and decided_by = auth.uid());

-- (Pas de politique DELETE : personne ne peut effacer une validation depuis le site.)

-- 3. Reprise des anciennes validations enregistrées par les enseignants ?
--    NON : les anciennes valeurs de project_data.approvals pouvaient être
--    modifiées par les élèves. Elles sont ignorées par la nouvelle version.
--    Revalider si besoin depuis le portail enseignant.

-- ============================================================
-- TESTS (à lancer séparément, même méthode que le 8 décembre)
-- ============================================================
-- begin;
--   set local role authenticated;
--   select set_config('request.jwt.claims',
--     '{"sub":"494ff0fb-3a3e-48b3-80c9-89cd276c6e5c","role":"authenticated"}', true);
--   -- Élève A tente de se valider : doit échouer (new row violates row-level security policy)
--   insert into public.project_approvals(project_id,stage,status,decided_by)
--   values ('494ff0fb-3a3e-48b3-80c9-89cd276c6e5c','final','approved','494ff0fb-3a3e-48b3-80c9-89cd276c6e5c');
-- rollback;
--
-- begin;
--   set local role authenticated;
--   select set_config('request.jwt.claims',
--     '{"sub":"fbfd06d3-40be-4030-8e79-e9a15480a98e","role":"authenticated"}', true);
--   -- Enseignant : doit réussir (1 ligne)
--   insert into public.project_approvals(project_id,stage,status,decided_by)
--   values ('6082001a-d616-4b5d-a6b2-baad7d584fa3','functions','approved','fbfd06d3-40be-4030-8e79-e9a15480a98e')
--   returning *;
-- rollback;
