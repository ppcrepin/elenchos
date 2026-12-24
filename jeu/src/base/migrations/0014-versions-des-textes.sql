-- La migration des versions : les versions remplacées d'un texte ouvert (règle 20 ; règle 18 ; Back-end, 24 décembre
-- 2026, second avis sur les corrections du lundi, voie (c), retenue par délégation ; lot 3, huitième tour). Son numéro :
-- le premier numéro libre à l'intégration (D-126 prévoit 0020, à confirmer). Celui du nom de ce fichier ne vaut que
-- dans la copie du lot 3.
--
-- Un erratum sur un texte déjà ouvert (règle 20) remplace sa ligne de `texte` sur place. Jusqu'ici, la version remplacée
-- ne se gardait nulle part : un calcul refait après une correction d'étiquette lisait l'étiquette corrigée, même pour
-- un jour d'avant la correction (la phrase du dimanche relue le lundi matin, le rattrapage des Pas de Côté par le
-- planificateur). L'import range désormais ici la version qu'il remplace, et un calcul daté du jour de jeu J lit le
-- texte tel qu'il était ce jour-là : la version remplacée le plus tôt après J, sinon celle d'aujourd'hui
-- (src/serveur/badges.ts, `texteAu`).
--
-- Une ligne par version remplacée, jamais une seule colonne « avant » : un texte peut être corrigé deux fois. La ligne
-- de `texte` telle qu'elle était, sauf son rôle (un texte ouvert n'en change pas) et la date de son retrait des
-- portraits (elle reste sur `texte`, datée elle aussi). `remplacee_le` : le jour de jeu de l'import qui l'a remplacée,
-- qui porte le nom du jour où il finit (une correction faite un lundi à 20h compte à partir du mardi). Deux corrections
-- le même jour de jeu : la première version remplacée reste ; celle d'entre les deux n'a été la version d'aucun jour de
-- jeu fini.
--
-- Des données publiques de l'Assemblée, aucune donnée de joueur, comme `texte`. Lue par le jeu seul (le planificateur
-- lit les textes en son nom ; aucun code du ménage ne la lit), écrite par le propriétaire seul, à l'import. Gardée tant
-- que le texte l'est : effacée avec lui (un texte ouvert ne quitte jamais le lot, C30). L'ancien code ne la lit ni ne
-- l'écrit : une correction qu'il importerait ne garderait pas sa version.
--
-- Un retour en arrière (avis de Back-end du 24 décembre 2026, voie (a), sans code) : en mode « roles », un serveur
-- d'avant cette migration qui démarre pendant qu'un serveur plus récent tourne retire au jeu le droit de lire
-- `texte_version`. Toutes les lectures de textes du serveur récent échouent alors (42501) : Répondre, Deviner, la
-- révélation, Moi, l'entrée. Rien n'est écrit de faux. Remède : redémarrer tout serveur plus récent encore en service.
-- En mode « repli », rien ne casse.
CREATE TABLE texte_version (
  texte_id text NOT NULL REFERENCES texte (id) ON DELETE CASCADE,
  remplacee_le date NOT NULL,
  tension text NOT NULL CHECK (tension IN ('S', 'EM', 'SR', 'P', 'T', 'SO', 'EP', 'L')),
  sens smallint NOT NULL CHECK (sens IN (0, 1)),
  contenu jsonb NOT NULL CHECK (jsonb_typeof(contenu) = 'object'),
  empreinte text NOT NULL CHECK (empreinte ~ '^[0-9a-f]{64}$'),
  erratum jsonb CHECK (erratum IS NULL OR jsonb_typeof(erratum) = 'object'),
  PRIMARY KEY (texte_id, remplacee_le)
);

ALTER TABLE texte_version ENABLE ROW LEVEL SECURITY;
ALTER TABLE texte_version FORCE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE texte_version FROM PUBLIC;
CREATE POLICY texte_version_lecture ON texte_version FOR SELECT USING (module_courant() IN ('jeu', 'proprietaire'));
CREATE POLICY texte_version_proprietaire ON texte_version FOR ALL USING (module_courant() = 'proprietaire')
  WITH CHECK (module_courant() = 'proprietaire');
