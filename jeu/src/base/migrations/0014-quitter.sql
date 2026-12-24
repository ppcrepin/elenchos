-- Migration : « Quitter un cercle » (règle 4 ; jeu/CONTRAT.md, 2.6 ; src/serveur/routes/quitter.ts). Lot 7 du jeu
-- entier, 23 décembre 2026 (docs/etape-6/plan-jeu-entier-avant-sortie.md, parties A et C). Son numéro est le premier
-- libre ; il n'est écrit nulle part ailleurs que dans le nom de ce fichier.
--
-- 1. LA MARQUE « A QUITTÉ UN CERCLE » : un objet de plus pour « déjà vu » (`vu.objet`), `cercle_quitte`, comme la
--    migration des Réglages l'a fait pour `fin_du_test`. Une ligne par joueur au plus, sans jour ni cercle : elle dit
--    seulement qu'il a quitté au moins un cercle, jamais lequel ni quand (la table n'a pas de colonne d'heure). Posée
--    par « Quitter », au nom du joueur, dans la transaction de son départ ; lue par `GET /api/etat` : un compte sans
--    cercle qui la porte voit 5.1 avec `premierCercle` faux. Elle vit tant que le compte existe, et part avec lui (clé
--    étrangère) ; sans cercle, elle ne part pas au départ d'un autre cercle (déclencheur membre_avant_depart, migration
--    de cloisonnement, qui n'efface que les objets du cercle quitté). Seul le joueur la voit (règle `vu_jeu`).
--    Ce n'est pas un `ObjetVu` (contrat.ts), et c'est voulu : `POST /api/vu` ne prend que ceux-là, et le téléphone ne
--    peut pas l'écrire ; seul le serveur la pose, au départ. « Emporter mes données » la rend (src/serveur/emporter.ts),
--    la carte des données la décrit (src/base/carte.ts, `vu`).
--
-- 2. SES TEMPÉRAMENTS DE LA PERSONNE, SANS CERCLE, EN LECTURE SEULEMENT. Le Mesuré et Le Tranché valent pour toute la
--    personne, et Moi les montre tous (règle 13, R9). La règle `temperament_jeu` (migration de cloisonnement) ne les
--    rend qu'à ses proches, dont il n'est lui-même qu'à travers un cercle : sans cercle, la base les lui cachait, à Moi
--    comme à « Emporter mes données ». « Quitter » efface ses tempéraments de la personne quand il quitte son dernier
--    cercle (src/serveur/routes/quitter.ts) : cette règle n'a donc à servir que si une telle ligne existe encore pour
--    un compte sans cercle (écrite par un autre chemin que « Quitter », ou restée d'avant) ; elle est gardée pour ce
--    cas, à la demande de l'orchestrateur. Une règle de plus, en lecture seulement, pour ses propres lignes :
--    `temperament_jeu` ne change pas, et l'écriture reste celle d'avant (moindre droit : le calcul du dimanche ne se
--    fait que pour les membres d'un cercle ; aucun chemin du module « jeu » n'écrit le tempérament d'un compte sans
--    cercle). Rien de plus pour personne d'autre.
--
-- Pas de table, pas de fonction, aucun droit nouveau (roles.ts ne change pas) : une contrainte élargie, une autre qui
-- tient la marque sans jour ni cercle, une règle de lecture ajoutée. Un ancien serveur qui redémarre après celle-ci joue
-- les migrations qu'il connaît, dont les empreintes n'ont pas changé, ignore celle-ci, et redonne les mêmes droits. Il
-- n'écrit jamais l'objet nouveau, et ne lit `vu` que par objet nommé ; son « Emporter mes données » écrit le nom de
-- l'objet tel quel (`cercle_quitte`), faute d'en connaître les mots (src/serveur/emporter.ts, `VUS[v.objet] ?? v.objet`).

ALTER TABLE vu DROP CONSTRAINT vu_objet_check;
ALTER TABLE vu ADD CONSTRAINT vu_objet_check
  CHECK (objet IN ('revelation', 'arrivee', 'cercle_lance', 'annonces', 'barre_pleine', 'fin_du_test', 'cercle_quitte'));
ALTER TABLE vu ADD CONSTRAINT vu_cercle_quitte_sans_jour_ni_cercle
  CHECK (objet <> 'cercle_quitte' OR (jour IS NULL AND cercle_id IS NULL));

CREATE POLICY temperament_jeu_lecture_soi ON temperament FOR SELECT
  USING (module_courant() = 'jeu' AND joueur_id = joueur_courant());
