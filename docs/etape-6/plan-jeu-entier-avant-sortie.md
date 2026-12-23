<!-- *Recopié par l'orchestrateur. Plan non relu par Cohérence ni par le Vérificateur ; la construction démarre sous D-110 et D-102.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Le jeu entier avant la sortie : plan de construction

*23 décembre 2026, soir. Back-end, Front-end et Game design. Rien n'a été modifié, commité ni poussé. Aucun processus n'a été touché. Les dossiers interdits n'ont pas été ouverts. Ce plan n'est relu ni par Cohérence ni par le Vérificateur.*

Vous m'avez écrit « priorité aux constructeurs » : les lots, leurs fichiers, leurs migrations et l'ordre de fusion viennent d'abord (parties A à D). La date et Apple restent courts (parties F et G).

---

## A. Les huit lots, pour huit constructeurs en parallèle

**Le constat qui rend le parallèle possible.** J'ai comparé les quatre chantiers en cours à `origin/main` :
- la coupure (`agent-a34609761a0e70fdb`) ;
- « Me déconnecter » (`agent-a43d941b38ec14ba5`) ;
- « Rien n'a été effacé » (`agent-af953d48264fb9a96`, verrouillé) ;
- la passe WebKit (`agent-a13b23409fe9f6931`).

Aucun ne touche les fichiers des lots 1 à 6 : `src/serveur/routes/*`, `ecrans/cercles.js`, `moi.js`, `revelation.js`, `aujourdhui.js`, `repondre.js`, `composants.js`, `style.css`, `effacement.ts`, `emporter.ts`, `config.ts`, `email.ts`.

Les recoupements sont ailleurs :
- le lot 7 (Quitter) recoupe ces chantiers sur `ecrans/reglages.js`, `textes/reglages.js`, `ecrans/entree.js`, `carte.ts`, `LISEZMOI.md` et le numéro de migration ;
- le lot 0 les recoupe sur `CONTRAT.md`, dans d'autres sections.

**Le contrat est déjà presque complet.** `contrat.ts` porte déjà tous les types nécessaires : `Proche`, `TitresPasses`, `MesTitres`, `Historique`, les étapes `badge` et `phrase_semaine`, `premierCercle`, `POST /api/cercle/quitter`. Les écrans des étapes `badge` et `phrase_semaine` existent déjà et sont aiguillés (`revelation.js`, lignes 666 et 667). Le serveur peut donc les servir sans casser les anciennes fabrications.

| # | Lot | Fichiers touchés (seul auteur) | Dépend de | Migration réservée | Relectures | Agent | Durée réelle avec relectures |
|---|---|---|---|---|---|---|---|
| 0 | **Socle** | `src/serveur/routes/index.ts`, `src/serveur/routes.ts`, nouveaux modules vides `routes/proche.ts` et `routes/quitter.ts` (répondent `introuvable`), `jeu/CONTRAT.md` (2.6, 2.9, 2.10, 2.11, partie 9), `tests/socle/serveur-http.test.ts` (une seule liste des routes pas encore servies). Rien d'autre | rien | aucune ; **gardien des numéros** | revue de code, Cohérence (contrat) | 2 à 3 h | ½ journée, jeudi 24 au matin |
| 1 | **Tempéraments** (règle 13) | nouveaux : `src/serveur/temperaments.ts`, `tests/socle/temperaments.test.ts` (base inventée sur 60 jours). Fournit `figerLesTemperaments(c, cercle, dimanche)` et la lecture par cercle et par personne. Aucun fichier de route | lot 0 (rien en pratique) | **0016**, seulement si le calcul hors du contexte d'un joueur demande une fonction de cloisonnement | revue de code, Game design (fidélité à la règle 13, marge des 4 sur 5) | 5 à 7 h | 1 à 1,5 jour |
| 2 | **Pause et sommeil** (règle 5) | nouveau `src/serveur/eveil.ts` : jugement figé à la première lecture après 18h10, ligne de `journee_cercle`, `ON CONFLICT`, rien de calculé à 18h pile (D-043). Puis `routes/deviner.ts` (lignes 150 à 162), `routes/aujourdhui.ts`, et **deux lignes seulement** de `routes/cercles.ts` (278 et 533 : « actif » au lieu de « membre »). Tests neufs `tests/socle/pause.test.ts`. Plus tard, l'écran 5.10 dans `ecrans/repondre.js` ou `aujourdhui.js` | lot 0 ; l'écran 5.10 attend l'avis d'UX sur Aujourd'hui | **0015**, seulement si une lecture « qui a répondu aux 7 derniers textes » est refusée par le cloisonnement (sinon `cloison_ont_repondu`, qui existe) | revue de code, Game design, UX (5.10) | 5 à 7 h, plus 2 h pour 5.10 | 1,5 jour, puis la queue de 5.10 |
| 3 | **Le dimanche soir** : Le Sans-Faute, Le Pas de Côté, la phrase de la semaine | `routes/revelation.ts` (seul lot qui l'écrit) et un nouveau module éventuel, `src/serveur/badges.ts` :<br>- Le Sans-Faute figé avec les titres ;<br>- Le Pas de Côté à la révélation du texte ;<br>- les étapes `badge` et `phrase_semaine` ;<br>- l'écriture de `portrait_dimanche` ;<br>- les accroches du lot 1 (`figerLesTemperaments`, dans le figeage existant) et du lot 2 (`eveilleLeDimanche` lit `eveil.ts`).<br>Aussi `ecrans/revelation.js`, `textes/revelation.js` (retouches seulement), et les tests de la révélation | lot 0 ; fusion après les lots 1 et 2 | **0017**, peu probable : les droits sur `titre` et `portrait_dimanche` existent | revue de code, Game design, UX (la remarque du porteur sur les badges, D-110) | 8 à 10 h | 2 jours |
| 4 | **Le cercle vu, serveur** : barres 4.2, tempéraments sous les visages, titres passés, écran d'un proche | `routes/cercles.ts` (après les deux lignes du lot 2) : `barres` avec `vueDuCercle` sur le portrait vu, `sousLeVisage`, `titresPasses`, et `POST /api/cercle/titres`, déplacée au module « cercles » par le lot 0. Puis `routes/proche.ts` (`POST /api/proche`). Tests socle, dont celui des réponses inversées : une réponse pas encore révélée ne déplace rien (règle 19) | lots 0 et 2 ; lit la table du lot 1 | **0018**, peu probable | revue de code, Game design (règle 19), Juridique (ce que voient les autres) | 6 à 8 h | 1,5 à 2 jours |
| 5 | **Le cercle vu, écrans** : 4.2, 4.3, 5.5 | `ecrans/cercles.js` (le visage d'un proche ouvre son écran, en sous-écran comme `memoire.sous`, sans toucher `app.js` ; le lien vers les titres passés), `textes/cercles.js` (les mots de 4.3 et 5.5 y vont : aucun nouveau fichier de mots). Tests navigateur neufs | lot 0 ; travaille contre le contrat et le faux serveur, en même temps que le lot 4 ; mots du lot M | aucune | revue de code, UX (maquettes 4.2, 4.3, 5.5), Direction artistique (la bande des curseurs, D-106) | 6 à 8 h | 1,5 à 2 jours |
| 6 | **Moi en entier** : 4.1 avec les tempéraments, 5.2 Mes titres, 5.3 Historique | `routes/moi.ts` (`GET /api/moi/titres`, `GET /api/moi/historique` avec `corrige`), `ecrans/moi.js` (garder la variante `touches`, D-104 point 4), `textes/moi.js`. L'historique ouvre la fiche par `ouvrirFiche` : le retour vers Moi se demande au lot 3, qui l'écrit dans `revelation.js` | lot 0 ; mots du lot M | aucune | revue de code, UX | 7 à 9 h | 1,5 jour |
| 7 | **Quitter un cercle** (règle 4 ; 5.7, 5.1 sans cercle) | serveur, tout de suite :<br>- `routes/quitter.ts` : accroche `avantDepart`, `DELETE FROM membre` du seul cercle, effacement du cercle resté vide par le rôle du ménage, sur le modèle de « Tout effacer » (`reglages.ts`, lignes 171 à 181) ;<br>- une fonction pour un cercle quitté, dans `src/base/effacement.ts` ;<br>- la marque de `premierCercle`, dont le fournisseur passe de `moi.ts` à ce module (lot 0, `routes.ts`) ;<br>- `src/serveur/emporter.ts`.<br>Après la coupure : `carte.ts`, `LISEZMOI.md`, la migration.<br>Écrans, après « Me déconnecter » et « Rien n'a été effacé » : `ecrans/reglages.js`, `textes/reglages.js` (Quitter et sa confirmation ; la ligne du Pas de Côté dans « Tout effacer » ; les mots revus de « Qui, durée, droits »), `ecrans/entree.js` et `textes/entree.js` (« quitte d'abord un de tes cercles »).<br>Tests à retourner : `navigateur/reglages.test.ts:315`, `entree.test.ts:501`, `socle/cercles.test.ts:400`, nouveau `socle/quitter.test.ts` | lot 0 ; coupure sur `main` (0013) avant la migration ; les deux chantiers d'écrans avant les écrans | **0014, sûre** : élargir la liste des objets de `vu` (comme 0010) d'une marque sans cercle, gardée tant que le compte existe. Pas de table, pas de fonction | revue de code, Cohérence, Juridique (ce qui part, ce qui reste sous « un ancien membre »), UX (confirmation 5.7 à refaire, contrat 2.6) | 8 à 10 h | 2 jours, écrans en fin |

**Ce qui n'est pas un lot de constructeur, mais tourne en même temps :**
- **M, les mots** (UX et Juridique, 4 à 6 h, 1 jour avec Cohérence et le Vérificateur). Recopier les maquettes validées (`docs/maquettes/maquettes-finales.html`) : 4.1, 4.3, 5.2, 5.3, 5.5, 5.7, 5.9, 5.10. Refaire la confirmation de Quitter. Réécrire « Qui, durée, droits » : il dit aujourd'hui « Avec les mises à jour qui les apportent : Le Sans-Faute […], tes tempéraments, ton Pas de Côté » ; il faut aussi ajouter Scaleway et l'e-mail. Mettre à jour la fiche de confidentialité d'Apple et les notes du relecteur. En attendant, les constructeurs posent `A_ECRIRE`, qui bloque la fabrication : rien ne part incomplet.
- **E, l'e-mail** (Back-end, 3 à 5 h, plus le porteur). Le code existe et est testé contre un faux service. L'API de Scaleway est « écrite de mémoire » (`email.ts`, en-tête) : il faut la vérifier à la source. Le site de Scaleway n'est pas joignable depuis cette session, il faudra autoriser l'hôte. Puis le pas-à-pas du porteur, et un vrai essai avec un compte de test. Ce lot peut revenir au constructeur 0 une fois le socle fusionné.
- **G, Game design** (2 à 3 h). Refaire la simulation du portrait sur la vraie table, avant la version qui apporte le portrait en entier (D-081 point 2). Préparer la question des 7 ou 8 tensions (D-081 point 5), qui pèse sur les barres et l'écran d'un proche.
- **I, l'intégration** (6 à 8 h, 1 jour) : fusions dans l'ordre, contrôle complet, tests navigateur, passe WebKit, captures sur base inventée, `DECISIONS-TECHNIQUES.md` (le seul lot qui l'écrit), Cohérence et Vérificateur sur l'ensemble.
- **Contenu**, hors de ce plan, mais il conditionne l'envoi : voir la partie F.

**Classement, du plus urgent au moins urgent :** 0, M, E (délais extérieurs : à lancer dès le « oui » sur le prix), G (la question au porteur), 4 et 5 (le chemin le plus long), 7 (serveur), 2, 3, 6, 1, puis 7 (écrans), I et la version pour Apple.

Total des constructeurs : environ 47 à 62 heures d'agent. Il faut ajouter environ 20 heures hors construction, et environ 25 heures de relectures.

## B. L'ordre de fusion, et ce qui fusionne mal

1. **D'abord, ce qui ne nous appartient pas** : coupure, puis « Me déconnecter », puis « Rien n'a été effacé » ; WebKit à tout moment après la coupure.
2. **Le lot 0 peut passer avant ce chaîne.** Il ne recoupe que `CONTRAT.md`, dans d'autres sections. Les branches de la chaîne fusionnent de toute façon `main`, qu'elles suivent de 28 à 39 commits de retard.
3. Ensuite :
   - le lot 1 (fichiers neufs seulement) ;
   - le lot 2, serveur (il pose ses deux lignes de `cercles.ts` avant le lot 4) ;
   - le lot 3 (il intègre les lots 1 et 2 dans `revelation.ts`) ;
   - le lot 4 ;
   - le lot 6 (indépendant, à tout moment après le lot 0) ;
   - le lot 5, après le lot 4, pour finir ses tests contre le vrai serveur ;
   - le lot 7, serveur et 0014, dès la coupure sur `main` ;
   - le lot 7, écrans, après les deux chantiers d'écrans ;
   - l'écran 5.10 du lot 2, avec ou après la mise en œuvre de l'avis d'UX sur Aujourd'hui ;
   - l'intégration.

**Ce qui fusionne mal :**
- Les lots 2 et 3 sur `revelation.ts` : le lot 2 ne l'écrit pas, il fournit `eveil.ts`.
- Les lots 2 et 4 sur `cercles.ts` : deux lignes, le lot 2 d'abord.
- Les lots 3 et 6 sur `revelation.js`, pour le retour de la fiche : le lot 3 l'écrit, à la demande du lot 6.
- Le lot 7 avec la chaîne en cours : `reglages.js`, `textes/reglages.js`, `entree.js`, `carte.ts`, `LISEZMOI.md`.
- Les lots 5 et 6 avec l'avis d'UX sur le défilement : il touchera `composants.js` et `style.css`, que ni 5 ni 6 n'écrivent. Fusionner le défilement avant eux si possible, sinon une passe dans l'intégration.
- L'écran 5.10 avec l'avis d'UX sur Aujourd'hui (`aujourdhui.js`, `repondre.js`).
- `harnais.ts` change dans la chaîne en cours : les tests navigateur des lots 5, 6 et 7 se recalent après sa fusion.
- `CONTRAT.md` : seuls le lot 0 et l'intégration l'écrivent ; les lots leur envoient leurs changements.

## C. Ce que la base doit recevoir

- **Réservations** : 0013 pour la coupure (pas à nous) ; **0014 pour Quitter (sûre)** ; 0015 pour la pause, 0016 pour les tempéraments, 0017 pour le dimanche, 0018 pour le cercle vu, toutes seulement en cas de besoin. Les lots 0, 5 et 6 n'ont pas de migration.
- **Le chargeur refuse les trous** (`lireMigrations`). Une migration ne fusionne donc qu'une fois toutes les plus basses sur `main`. Le gardien (constructeur 0, puis l'intégration) libère un numéro inutilisé et renumérote les suivants avant leur fusion. C'est permis tant qu'aucune n'a été jouée en ligne. Une migration jouée ne change plus.
- **Aucune reprise de données.** Les tables du jeu entier existent depuis 0001 avec les droits du rôle `jeu` : `titre`, `temperament`, `portrait_dimanche`, `journee_cercle`. Le départ (règle 4) est déjà fait par la base (`membre_avant_depart`). Les lignes s'écrivent à la première lecture, et les dimanches déjà figés ne changent pas. Personne ne peut être mis en pause avant 7 textes depuis son arrivée : le père n'en aura pas avant fin décembre au plus tôt.
- **Pour le porteur, son compte de test et son père** :
  - 0014 est additive et se joue en transaction, sous verrou, avec son empreinte ;
  - elle s'essaie sur une base inventée amenée à 0013, avec des joueurs inventés (`outils/joueurs-inventes.ts`), en mode « roles » comme en repli ; jamais sur une copie des vraies données ;
  - avant la mise en ligne, il faut vérifier la date de la dernière sauvegarde de Scalingo ;
  - les anciennes fabrications continuent de marcher : le contrat ne fait que grandir, et `FABRICATION_MINIMALE` ne bouge pas.
- **L'ancien code ne démarre jamais après le nouveau.** 0014 n'ajoute ni table ni fonction : un ancien conteneur qui redémarre ne retire aucun droit. Si 0015 ou 0016 ajoutent une fonction, la consigne de `DECISIONS-TECHNIQUES.md` (6.4) s'applique : en cas de redémarrage d'un ancien conteneur pendant le chevauchement, redémarrer le nouveau. Un retour arrière se fait par un nouveau déploiement. Il reste un point à vérifier par le lot 7 : qu'un ancien « Emporter mes données » ne bute pas sur la nouvelle marque de `vu`.
- **Mises en ligne** : jamais entre 17h30 et 18h30 ; jamais pendant une relecture d'Apple, sauf en cas de fuite.

## D. L'inventaire, pièce par pièce

| Pièce | Ce qui existe | Ce qui est caché | Ce qui manque |
|---|---|---|---|
| Écran d'un proche (4.3) | type `Proche` ; moteur (`portraitVu`, `sesSurprises`) | route `POST /api/proche` inscrite, qui répond `introuvable` | la route, l'écran, les mots (maquette seulement), les tests |
| Pause et sommeil (5.9, 5.10) | moteur (`enPause`, `eveilleLeLendemain`, testés) ; `journee_cercle.eveille` ; lu par `deviner.ts` et par `eveilleLeDimanche` ; bandeau `cercle_incomplet` | — | personne n'écrit `eveille`, qui retombe sur la règle « 3 membres arrivés » ; « actif » vaut « membre » (`cercles.ts`, lignes 36, 278 et 533) ; l'écran 5.10 (en-tête de `repondre.js`) |
| Portrait entier (4.1, 4.2, 5.2, 5.3) | « Moi, réduit » servi | `barres` vides, qu'écran saurait dessiner (`cercles.js`, ligne 405) ; deux routes en `introuvable` | barres serveur, tempéraments dans Moi, Mes titres, Historique (le texte corrigé est déjà dans la fiche) |
| Tempéraments | moteur complet ; table et droits ; `moi.ts` lit la table | — | le calcul du dimanche et l'écriture ; l'affichage sous les visages et dans l'écran d'un proche |
| Badges rares | Le Sans-Faute calculé par `titresDuDimanche` (que le serveur ignore) ; `pasDeCote` ; sortes de `titre` ; effacement au départ ; ordre des distinctions dans `cercles.ts` | `ecranBadge`, aiguillé ; la ligne du Pas de Côté de « Tout effacer » (`textes/reglages.js`, ligne 112) | l'écriture et les étapes de la révélation (en-tête de `revelation.ts`, ligne 25) |
| Phrase de la semaine | `phraseDimanche` ; table `portrait_dimanche` | `ecranPhrase`, aiguillé | l'étape serveur et l'écriture du dimanche |
| Titres passés (5.5) | `titresPasses` du moteur | `POST /api/cercle/titres` en `introuvable` ; `Cercle.titresPasses` toujours faux | la route, l'écran 5.5 |
| Quitter | contrat 2.6 ; déclencheur de départ ; modèle de « Tout effacer » ; `apresQuitter` (`cercles.js`, ligne 149) | route en `introuvable` ; `premierCercle` toujours vrai ; « quitte d'abord » caché (`entree.js`, ligne 715) | la route, la marque (0014), la confirmation 5.7, les tests |
| E-mail | `email.ts`, routes, écrans adresse et code ; bouton montré si `voies.email` | `VOIE_EMAIL` éteinte | domaine, Scaleway, enregistrements DNS, réglages, essai réel, mots de confidentialité |

**Avis d'UX en cours, et où ils entrent :**
- Aujourd'hui : l'écran 5.10 du lot 2.
- Défilement : les écrans longs des lots 5 et 6, par `composants.js` et `style.css`.
- Raison écrite sous « Autre » : son rapport (`rapports/raison-ecrite-badges.md`) recommande de ne rien changer. Si le porteur dit oui, c'est un lot neuf (Répondre, révélation, base, Juridique), et 2 à 4 jours de plus.

## E. Ce que le porteur fait lui-même, le prix d'abord

1. **Le domaine** : 6 à 10 € par an, prix à vérifier à la source avant son « oui ». La disponibilité d'elenchos.fr n'est pas vérifiée. Environ 15 minutes.
2. **Scaleway** :
   - prix : 0 € jusqu'à 300 e-mails par mois, puis 0,25 € les 1 000, d'après une recherche, pas lu à la source ; une carte sera sans doute demandée ;
   - gestes : 30 à 45 minutes, puis une attente de vérification. Compte, projet, clé d'API, puis les enregistrements SPF, DKIM et MX (exigés d'après le guide de démarrage de Scaleway), et DMARC, conseillé.
3. **Scalingo** : rien à payer en plus. Il pose `VOIE_EMAIL=allumee`, `SCALEWAY_CLE_SECRETE`, `SCALEWAY_ID_PROJET`, `EMAIL_EXPEDITEUR` et `SCALEWAY_REGION`, puis redémarre. Environ 10 minutes, jamais pendant une relecture d'Apple.
4. **Apple** : rien à payer en plus. Il met à jour la fiche de confidentialité (l'e-mail), colle les notes, et refait la vidéo seulement si le parcours filmé change (environ 1h10). Puis il envoie et publie : ces gestes lui reviennent (D-102 point 3).
5. **Jouer un soir** sur la version complète : répondre avant 18h, puis la révélation.
6. **Les questions**, en QCM :
   - l'option pour Apple (partie G) ;
   - le prix du domaine ;
   - l'adresse du jeu. Je recommande de **garder l'adresse de Scalingo pour la sortie** et de n'utiliser le domaine que pour l'e-mail. Changer d'adresse demanderait une nouvelle fabrication, des liens universels sur le domaine, de nouvelles adresses de retour chez Google, et ferait perdre au père sa session, son message de 18h et son icône dans Chrome ;
   - 7 ou 8 tensions ;
   - la raison sous « Autre ».

## F. La date, franchement

- **Jeudi 24** : le socle, puis les lots 1 à 7 côté serveur et les lots 5 et 6 en même temps ; la chaîne en cours se termine.
- **Vendredi 25 et samedi 26** : les relectures ; les écrans du lot 7 après la chaîne.
- **Dimanche 27** : l'intégration.
- **Lundi 28** : la mise en ligne, l'e-mail allumé, la fabrication, et un soir de jeu du porteur.
- **Mardi 29** : la vidéo si elle est à refaire, puis l'envoi.

**Version complète prête pour Apple : mardi 29 décembre au soir au plus tôt ; plus probablement le mercredi 30 ou le jeudi 31.** Sortie sur l'App Store : le 31 décembre au plus tôt, plus probablement la semaine du 4 janvier ; à la mi-janvier si Apple demande une correction.

**Ce qui peut repousser :**
- la chaîne en cours qui glisse : la coupure est « OK avec corrections », la passe WebKit est « à reprendre » ;
- une relecture qui demande une reprise : environ une demi-journée chacune ;
- les avis d'UX en cours, qui peuvent forcer une reprise d'écrans ;
- la disponibilité du porteur pendant les fêtes ;
- les délais de Scaleway et du DNS, et son API à vérifier ;
- **les textes** : il en faut 21 jours devant soi le jour de l'envoi (`sortie/echeances.md`). Le lot couvre jusqu'au 15 ou 16 janvier. Un envoi le 30 décembre demande donc 3 à 5 textes neufs vérifiés, alors que l'Assemblée ne siège pas avant le 5 janvier ;
- l'absence de Mac libre chez GitHub ;
- la lenteur d'Apple pendant les fêtes ;
- un refus au titre de la règle 5.1.1 (ix).

**À dire franchement au porteur.** Une partie du « complet » sera dans l'application sans pouvoir se voir avec de vraies données avant des semaines :
- les tempéraments : vers le 21 février 2027 ;
- Le Pas de Côté et les barres avec des noms : il faut un curseur net, donc plusieurs semaines ;
- les titres passés : à partir du 3 janvier.

Il les verra sur des captures faites avec une base inventée.

## G. L'envoi à Apple

**Vérifié sur l'aide d'Apple, le 23 décembre :**
- l'option « Publier manuellement cette version » existe, et une version acceptée attend « En attente de publication par le développeur » ;
- Apple envoie un rappel au-delà de 30 jours ;
- une version dans cet état peut être retirée de la vérification : elle passe « rejetée par le développeur », et l'on peut « soumettre une nouvelle fabrication ». La relecture recommence alors depuis le début.

Sources :
- https://developer.apple.com/help/app-store-connect/manage-your-apps-availability/select-an-app-store-version-release-option
- https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/remove-a-submission-from-review
- https://developer.apple.com/help/app-store-connect/reference/app-and-submission-statuses

**Pas vérifié** : créer une version 1.1 pendant que la 1.0 attend ; la durée d'une seconde relecture ; le calendrier des fêtes 2026. Les années passées, Apple restait ouvert, avec des relectures plus lentes vers le 23 au 27 décembre (presse spécialisée).

**Option 1 (recommandée) : envoyer la version déjà prête le samedi 26, comme prévu, avec publication manuelle.**
- Elle attend d'être acceptée. Quand la version complète est prête, on la retire, puis on soumet la nouvelle fabrication.
- Règle à faire valider : si la première n'est pas encore jugée quand le serveur complet est prêt, on la retire tout de suite. Elle ne retarde alors rien.
- Avantage : on sait 4 à 6 jours plus tôt si Apple refuse un particulier. C'est le plus gros risque du projet, et il ouvrirait des semaines de démarches pour une structure.
- Coûts : rien ne change chez Scalingo pendant que la première version est en relecture, ce qui fige aussi les corrections pour le père ; environ 40 minutes de gestes en plus pour le porteur ; un clic sur « Publier » par erreur publierait une version incomplète.
- Limite : une acceptation de la première ne garantit pas la seconde, car le relecteur peut changer.

**Option 2 : attendre la version complète.**
- Avantages : une seule relecture, aucun gel pendant la construction.
- Risque : un refus de principe n'arrive que début janvier.

---

## Décisions antérieures touchées

- **D-110** points 1 à 3 : appliqués. Ce plan y répond, et pose au porteur les questions de son point 3.
- **D-075 point 1**, remplacé par D-110 ; **D-083 point 3** (l'e-mail par mise à jour) devient sans objet ; **D-094 point 4**.
- **D-057 point 2 et D-060 point 2** : la recommandation de garder l'adresse de Scalingo à la sortie s'écarte de l'idée d'un domaine pour l'adresse du jeu. **À trancher par le porteur.**
- **D-081 points 2 et 5, D-097** : la simulation du portrait et la question des tensions passent avant l'envoi.
- **D-104 points 1 et 4, D-106** : la variante `touches` est gardée ; la bande des curseurs est réutilisée.
- **D-043**, **D-029**, **D-045 point 2**, **D-066 point 1**, **D-067** : respectés dans la conception.
- **D-054, D-075 point 2, D-102 points 2 et 3, D-078 point 1** : règles de mise en ligne et pouvoirs réservés au porteur.
- **D-098, D-105 point 5** (la vidéo), **D-101 et D-105 point 6** (la coupure), **D-109 point 3** (la chaîne en cours).
- **D-063** (le prix avant toute dépense), **D-102 point 3** (l'envoi et la publication).
- Le contrat, sections 2.6, 2.9, 2.10 et 2.11 ; `produit.md` §5.

## Limites et doutes

- Les estimations viennent de l'étape 2 et ne sont pas des engagements. Les relectures, qui passent une par une par l'orchestrateur, sont le vrai goulot.
- Je n'ai pas vérifié en base que les lectures nécessaires passent le cloisonnement : réponses des proches pour la pause, calcul du dimanche hors du contexte d'un joueur. D'où les réservations 0015 et 0016.
- Je n'ai pas vérifié qu'« Emporter mes données » accepte la nouvelle marque de `vu`.
- Scaleway n'est pas joignable d'ici : son prix et ses enregistrements DNS viennent d'une recherche. La disponibilité du domaine n'est pas vérifiée.
- La réutilisation de la vidéo pour la version complète est un jugement, pas une certitude.
- Les avis d'UX sur Aujourd'hui et sur le défilement, encore inconnus, peuvent ajouter une reprise d'écrans.
