-- ============================================================
-- Mission Labyrinthe — validations simplifiées (10 décembre 2026)
-- Trois validations : recensement des tâches, planning, projet final noté sur 20.
-- À exécuter UNE FOIS dans Supabase > SQL Editor, APRÈS le script du 9 décembre.
-- Ne supprime aucune donnée. Peut être relancé sans risque.
-- ============================================================

-- 1. Nouvelle étape « tasks » (recensement des tâches).
--    'functions' reste accepté pour ne pas casser d'éventuelles lignes de test,
--    mais le site ne l'utilise plus.
alter table public.project_approvals drop constraint if exists project_approvals_stage_check;
alter table public.project_approvals
  add constraint project_approvals_stage_check
  check (stage in ('tasks','planning','functions','final'));

-- 2. Grille de la validation finale et note sur 20.
alter table public.project_approvals add column if not exists details jsonb;
alter table public.project_approvals add column if not exists score numeric(4,1);
alter table public.project_approvals drop constraint if exists project_approvals_score_check;
alter table public.project_approvals
  add constraint project_approvals_score_check
  check (score is null or (score >= 0 and score <= 20));

-- Les règles d'accès (RLS) du 9 décembre s'appliquent aussi aux nouvelles colonnes :
-- le binôme lit sa grille et sa note, seul l'enseignant peut les écrire.

-- ============================================================
-- VÉRIFICATION (à lancer seule, après le script) : doit afficher details et score
-- select column_name, data_type from information_schema.columns
-- where table_schema='public' and table_name='project_approvals' order by ordinal_position;
-- ============================================================
