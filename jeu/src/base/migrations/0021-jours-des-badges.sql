-- La migration des jours des badges : les jours de jeu dont la révélation de 18h a été servie par une version qui
-- calcule les badges rares (Game design, 24 décembre 2026, pas-de-cote-avant-mise-en-ligne-game-design.md ; D-140
-- point 4 ; la table, décidée par délégation le 25 décembre ; intégration 3, partie 4). Son numéro, fixé à
-- l'intégration (D-126 point 5 e), n'est écrit nulle part ailleurs que dans le nom de ce fichier.
--
-- La règle : Le Pas de Côté d'un texte ne s'écrit que si la révélation de ce texte a commencé à 18h sous une version
-- qui le calcule ; Le Sans-Faute d'une semaine, que si la révélation de son dimanche l'a fait. Sinon, il serait écrit
-- sans jamais avoir été annoncé : l'ancienne version ne le montrait pas, et un joueur qui a touché « Finir » le verrait
-- ensuite sous les visages et dans Mes titres. La preuve qu'une telle version a servi le 18h du jour J : un serveur qui
-- tournait depuis 17h45 au plus tard ce jour-là, et tourne encore après 18h (src/serveur/badges.ts, `serveurDu18h`). Il
-- l'écrit ici, une fois, après 18h (le planificateur). Un serveur démarré plus tard le même soir la relit : les badges
-- de J restent calculables après un redémarrage. L'ancienne version n'écrit jamais cette ligne ; un jour dont elle a
-- servi le 18h (avant la mise en ligne, après un retour arrière fait avant 18h, ou quand une installation échoue après
-- ses migrations) n'a donc pas sa ligne, ni de badge. Un retour en arrière fait après 18h laisse la ligne du jour : une
-- limite (DECISIONS-TECHNIQUES.md, partie 5). Un redémarrage entre 17h45 et le premier passage du planificateur après 18h fait
-- perdre les badges du jour : accepté, un badge en moins vaut mieux qu'un badge muet.
--
-- Une ligne par jour de jeu, la date seule, aucune donnée de joueur. Écrite par le ménage seul (le module du
-- planificateur), jamais avant 18h ce jour-là, ni à partir du 18h suivant : seul le dernier jour clos s'inscrit ; lue par le jeu (la révélation, le planificateur qui fige au nom d'un
-- membre) et par le ménage. Jamais changée ni effacée : une ligne par jour, gardée tant que la base existe.
--
-- Un retour en arrière, en mode « roles » : un serveur d'avant cette migration qui démarre pendant qu'un serveur plus
-- récent tourne retire au jeu et au ménage leurs droits sur cette table (DECISIONS-TECHNIQUES.md, 6.4, « L'ancien code
-- ne doit jamais démarrer après le nouveau »). Le serveur récent la lit pour les jours d'avant son propre démarrage (une
-- révélation rouverte avant 18h le jour où il a démarré, Le Cercle qui en dépend, le rattrapage du planificateur) : ces
-- lectures échouent alors (42501), et le planificateur écrit une erreur au journal au lieu de la ligne. Rien n'est écrit
-- de faux. Remède : redémarrer tout serveur plus récent encore en service. En mode « repli », rien ne casse.
CREATE TABLE jour_des_badges (
  jour date PRIMARY KEY
);

ALTER TABLE jour_des_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE jour_des_badges FORCE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE jour_des_badges FROM PUBLIC;
CREATE POLICY jour_des_badges_lecture ON jour_des_badges FOR SELECT USING (module_courant() IN ('jeu', 'menage'));
-- Jamais avant 18h ce jour-là, à l'heure déclarée du serveur (`instant_du_jeu`) : une ligne écrite d'avance ne prouverait
-- rien. Jamais à partir du 18h suivant (revue de la table des jours des badges, constat 5) : seul le dernier jour clos
-- reste inscriptible, celui dont la révélation est en cours, le seul que le code écrive (src/serveur/badges.ts,
-- `creerNoteDuJourDesBadges`) ; une ligne pour un jour plus ancien, écrite par un défaut ou par un geste, donnerait les
-- badges d'un jour que l'ancienne version a pu servir. Un serveur dont le planificateur n'a pas tourné entre deux 18h
-- (plus de 24 heures de panne, ou un jeu coupé jusque-là) perd ce jour-là.
CREATE POLICY jour_des_badges_ecriture ON jour_des_badges FOR INSERT
  WITH CHECK (module_courant() = 'menage' AND fin_du_jour_de_jeu(jour) <= instant_du_jeu()
    AND instant_du_jeu() < fin_du_jour_de_jeu(jour + 1));
