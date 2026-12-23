-- Migration 0012 : la porte web (D-094, 22 décembre 2026 ; jeu/CONTRAT.md, partie 12 ; docs/etape-6/android-construction.md).
-- Un proche qui n'a pas d'iPhone joue dans son navigateur, sur la même base, dans les mêmes cercles.
--
-- Elle ne fait qu'ajouter (règle 0 du cahier) : une colonne facultative, deux tables, leurs règles. Tant que le réglage
-- VOIE_WEB ne vaut pas « oui », le serveur n'y écrit rien, et rien de ce qu'il répond n'en dépend. Il les lit pourtant,
-- vides : le ménage (les envois de plus de 7 jours), « Emporter mes données » et « Tout effacer » passent par les deux
-- tables réglage éteint aussi, pour qu'un réglage éteint après coup ne laisse rien derrière lui ; et le retour de Google
-- relit `connexion_en_cours.porte`, toujours vide.
--
-- 1. `connexion_en_cours.porte` : « web » pour une connexion par Google commencée dans un navigateur, vide pour
--    l'application. Au retour de Google, le serveur y lit où mener le joueur : la page `/jouer/connexion`, au lieu de
--    l'adresse `elenchos://connexion` de l'application (C6).
-- 2. `abonnement_web` : l'abonnement d'un navigateur au message de 18h (Web Push), un par session, comme `abonnement`
--    (migration 0001) pour Apple. Le navigateur donne une adresse du service de Chrome et deux clés. Le serveur ne
--    garde de l'adresse que son chemin (`jeton_web`) : le service est toujours `https://fcm.googleapis.com`, le seul
--    permis (C7). Les deux clés chiffrent le message pour ce seul navigateur (RFC 8291, P-06) : `cle_publique`, la clé
--    publique du navigateur (65 octets en base64url, 87 signes, qui commencent par « B ») ; `cle_auth`, son secret
--    (16 octets, 22 signes). L'abonnement part avec sa session (déconnexion, échéance), avec le joueur (« Tout
--    effacer »), et quand le service répond 404 ou 410 (planificateur.ts).
-- 3. `envoi_web` : un envoi par le web, comme `envoi` (migration 0001) : le verrou « un par soir et par abonnement »
--    (index partiel), et le numéro tiré au hasard que le service worker renvoie à la réception (`POST /api/recu`).
--    Gardé 7 jours, puis effacé par le ménage (menage.ts), comme les envois d'Apple.
--
-- Aucune contrainte « valeur unique » sur le chemin : au premier doublon, la base écrirait la valeur dans son journal
-- (P-07, vigilance). Le serveur vérifie chaque valeur avant de l'écrire (routes/message.ts) : une contrainte de forme
-- ne se déclenche donc jamais sur une demande, car son refus recopierait la ligne dans ce même journal. Les contraintes
-- de forme refusent en plus toute adresse e-mail, toute adresse internet et toute adresse IP (carte des données, P-04).

ALTER TABLE connexion_en_cours ADD COLUMN porte text CHECK (porte IN ('web'));

CREATE TABLE abonnement_web (
  id uuid PRIMARY KEY,
  joueur_id uuid NOT NULL REFERENCES joueur (id) ON DELETE CASCADE,
  session_id uuid NOT NULL UNIQUE,
  -- Au plus 1000 signes : la base ne compte pas au-delà de 255 répétitions dans une expression régulière.
  jeton_web text NOT NULL CHECK (jeton_web ~ '^/[A-Za-z0-9_:/-]{16,}$' AND char_length(jeton_web) <= 1000),
  cle_publique text NOT NULL CHECK (cle_publique ~ '^B[A-Za-z0-9_-]{86}$'),
  cle_auth text NOT NULL CHECK (cle_auth ~ '^[A-Za-z0-9_-]{22}$'),
  FOREIGN KEY (session_id, joueur_id) REFERENCES session (id, joueur_id) ON DELETE CASCADE
);
CREATE INDEX abonnement_web_joueur ON abonnement_web (joueur_id);

CREATE TABLE envoi_web (
  id uuid PRIMARY KEY,
  abonnement_web_id uuid NOT NULL REFERENCES abonnement_web (id) ON DELETE CASCADE,
  sorte text NOT NULL CHECK (sorte IN ('soir', 'arrivee')),
  jour date NOT NULL,
  envoye_a timestamptz NOT NULL,
  reponse_code smallint CHECK (reponse_code BETWEEN 100 AND 599),
  recu_a timestamptz
);
CREATE UNIQUE INDEX envoi_web_un_par_soir ON envoi_web (abonnement_web_id, jour) WHERE sorte = 'soir';

-- Les règles, comme pour `abonnement` et `envoi` (migration 0002) : le cloisonnement par ligne, imposé même au
-- propriétaire (mode « repli ») ; rien pour qui n'a pas de règle.
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['abonnement_web', 'envoi_web']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format('REVOKE ALL ON TABLE %I FROM PUBLIC', t);
    -- Le ménage (effacement à la demande, échéances) voit et efface tout ce qui porte une donnée de joueur.
    EXECUTE format('CREATE POLICY %I ON %I FOR ALL USING (module_courant() = ''menage'') WITH CHECK (module_courant() = ''menage'')',
      t || '_menage', t);
  END LOOP;
END $$;

-- Le jeu : son abonnement seulement, celui du joueur déclaré (les droits de la table disent quelles commandes : roles.ts).
CREATE POLICY abonnement_web_jeu ON abonnement_web FOR ALL
  USING (module_courant() = 'jeu' AND joueur_id = joueur_courant())
  WITH CHECK (module_courant() = 'jeu' AND joueur_id = joueur_courant());
-- L'envoi : lit tous les abonnements, retire ceux que le service refuse (404, 410), écrit les envois (P-22).
CREATE POLICY abonnement_web_envoi_lecture ON abonnement_web FOR SELECT USING (module_courant() = 'envoi');
CREATE POLICY abonnement_web_envoi_retrait ON abonnement_web FOR DELETE USING (module_courant() = 'envoi');
CREATE POLICY envoi_web_envoi ON envoi_web FOR ALL USING (module_courant() = 'envoi') WITH CHECK (module_courant() = 'envoi');
