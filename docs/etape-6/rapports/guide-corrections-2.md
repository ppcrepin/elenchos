# Le guide de demain, seconde passe de corrections (`docs/etape-6/pas-a-pas-etape1.md`)

*UX, avec Back-end pour les faits, 21 décembre 2026 au soir. Seuls le guide et ce rapport sont modifiés. Rien n'est commis. Sources : `guide-verification.md` (Vérificateur, 12 corrections), `guide-coherence.md` (Cohérence, 19 écarts), `sortie-guide-corrige.md`, `sortie-repetition-scalingo.md`, `sortie-corrections-finales-code.md`, `jeu/src/serveur/principal.ts`, `config.ts`, `pages.ts`, `journal.ts`, D-043, D-048, D-052, D-054, D-055, D-063, D-075 à D-077 (dont D-077 point 4 dans sa version alignée du commit `2438079`). Les dossiers `a-ne-pas-ouvrir` et `docs/essai/` n'ont pas été ouverts.*

## En bref

- **Vérificateur : 11 corrections faites sur 12.** La douzième (V12, le QCM de ratification de D-077) ne se fait pas dans le guide : elle revient à l'orchestrateur.
- **Cohérence : 19 écarts sur 19 faits**, dont l'écart 19 (facultatif).
- **Les cinq recoupements demandés sont fondus en un seul texte** (partie 3 ci-dessous).
- **Les trois ajouts sont faits.** Le premier est adapté sur un point, d'après le code : la ligne `RESPONSABLE…` ne peut pas apparaître en 5.1 (partie 4).
- **Les faits du brief sont écrits**, aux endroits où le porteur les lira (partie 5). L'encadré du haut suit l'état réel : l'« allez-y », 5.1, la minute sur l'iPhone, la minute dans le Bloc-notes, puis l'arrêt.
- **Un mot d'écran de Scalingo est donné d'après sa documentation**, toujours marqué ▲ : **Trigger deployment**. La liste des installations et **Generate API Key** à la place de **Request Access** restent ▲, sans source (partie 6).
- **Tous les renvois sont revérifiés** après les modifications (partie 8). L'en-tête dit maintenant : « relu par Cohérence et le Vérificateur (OK avec corrections, appliquées) ». Le guide ne portait aucune marque « non relu » : il n'y en avait que dans l'en-tête du rapport précédent, que je n'ai pas touché.

---

## 1. Vérificateur (`guide-verification.md`)

| # | État | Où, et comment |
|---|---|---|
| **1. L'encadré du haut** | Fait, adapté à l'état réel | Ligne 3 : l'encadré remplace l'« État ». Il dit ce qui est fait et ce que le porteur fait le mardi matin (l'« allez-y », 5.1 avec ses deux minutes de vérifications, « 5.1 faite. »), puis l'arrêt. Il donne ensuite les deux signaux de reprise, avec la date des 48 heures. Le titre porte la date (« Mardi 22 décembre au matin ») au lieu de « Demain » : il reste juste si le porteur le lit mardi matin. « Dans n'importe quel ordre » devient « l'un après l'autre » : TestFlight suppose la fabrication, qui suppose 1.11 (hors plan B). L'ancien « État » descend tout à la fin, dans une section « Ce qui a changé depuis la première version », avec les écarts 1 et 6 de Cohérence appliqués. 5.1 commence par « Dès que l'équipe vous écrit « Le code est sur mise-en-ligne » : ». |
| **2. 5.1, gestes 1 à 3** | Fait, deux adaptations | Les gestes 1 à 3 sont repris mot pour mot, et leurs numéros ne changent pas. Le bouton porte son nom tiré de la documentation de Scalingo (partie 6). La ligne « Horaires : règle suspendue… » sort du geste 3. **« Écrivez-nous : « 5.1 faite. » » passe à la fin de 5.1**, après les gestes 4 et 5 : le message doit dire que tout 5.1 est fait, la minute sur l'iPhone comprise. |
| **3. Le signal d'Apple, 48 heures** | Fait, avec la date | Fin de 5.1 : le paragraphe est repris mot pour mot, plus « donc le mercredi 23 décembre au soir ». « 48 heures après votre demande » figure aussi dans l'encadré de 1.9 et dans la partie 6, avec la même date. 1.9 dit maintenant « Fait le lundi 21 décembre au soir. ». La demande n'a pas plus de 48 heures : rien à dire au porteur dès demain. |
| **4. « Ce qui n'est pas encore sûr », l'installation** | Fait, fondu avec l'écart 14 | Partie 3 ci-dessous. |
| **5. Le cas 42501** | Fait, fondu avec les écarts 7 et 8 | Partie 3. La phrase « Si la dernière dit encore « mode preparation »… » est ajoutée au geste 6, mot pour mot. |
| **6. `PREMIER_JOUR`, l'équipe donne la date** | Fait, fondu avec l'écart 5 | Partie 3. |
| **7. Gestionnaire sur l'iPhone seulement** | Fait, placé plus tôt | La phrase est placée à la fin du geste 1 de 5.2, avant tout bouton, et non au geste 3. Elle demande de s'arrêter « avant le geste 2 » : lue au geste 3, elle viendrait après les clés créées (ordre d'apparition = ordre de besoin). |
| **8. L'« allez-y », déplacé** | Fait, fondu avec l'écart 4 | Partie 3. |
| **9. 2 h 45** | Fait, fondu avec l'écart 15 | Partie 3. |
| **10. La base chez Scalingo** | Fait, mot pour mot | « Ce qui n'est pas encore sûr », deuxième puce. |
| **11. Une ligne mal jointe** | Fait, mot pour mot | 3.7, fin du paragraphe sur le .p8. |
| **12. « À ratifier »** | Sans objet dans le guide | Rien à changer, comme le dit le Vérificateur. Le QCM de ratification de D-077 part avec le guide ou avant lui (partie 9). |

## 2. Cohérence (`guide-coherence.md`)

| Écart | État | Où, et comment |
|---|---|---|
| **1. `FIN_DU_TEST`** | Fait, mot pour mot | 3.7, ligne « N'ajoutez rien d'autre » ; et la phrase de l'ancien en-tête, désormais dans « Ce qui a changé depuis la première version ». |
| **2. Le mois de préavis, 26 €** | Fait, mot pour mot | « Ce que ça coûte », après « (D-055, D-063). » ; et l'encadré « La carte » de la partie 3, à la fin. |
| **3. La portée de la règle 3** | Fait, mot pour mot | Règle 3 : « Rien ne se met en ligne, et rien ne part chez Apple (fabrication pour TestFlight, envoi à l'App Store), sans votre « allez-y » écrit, le jour même », et « D-075 suspend D-043, point 2, ». |
| **4. « Partie 2 faite » n'est pas un « allez-y »** | Fait, fondu avec V8 | Partie 3. Le sommaire, ligne de 1.11 : « avec votre « allez-y » du jour (4) ». |
| **5. Le repère des 16h30** | Fait, fondu avec V6 | Partie 3. 3.7, première puce, et 5.4, mot pour mot. D-077 point 4 est déjà aligné dans le journal (commit `2438079`) : le guide le suit. |
| **6. L'en-tête cite D-075** | Fait | « (D-077, point 4, à ratifier) », dans la phrase de l'ancien en-tête descendue à la fin. |
| **7. La capture du 42501** | Fait, fondu avec V5 et l'écart 8 | Partie 3. |
| **8. « Avant de les enregistrer »** | Fait, fondu | Partie 3. |
| **9. Le mot « code »** | Fait, mot pour mot | Règle 1 : la phrase sur les codes d'erreur vient en fin de règle, pour que « Vous les tapez vous-même » désigne toujours les secrets. « Ce que vous ne faites jamais » : « un code de connexion, de vérification ou de secours ». |
| **10. 5.2, geste 7** | Fait | « `RESPONSABLE`, `RESPONSABLE_PRENOM` et `RESPONSABLE_CONTACT` », plus un renvoi à la ligne du geste 6 qui les nomme (ajout 1). |
| **11. L'adresse de contact** | Fait, mot pour mot | 3.7 : « …votre adresse e-mail personnelle », et la puce sur `RESPONSABLE_CONTACT`. Aucune adresse n'est écrite. |
| **12. 1.5, « à l'étape 2 »** | Fait, mot pour mot | 1.5 : « Elle sert dès la première version : « Tout effacer » en fait partie (D-075). » |
| **13. L'en-tête, la répétition** | Fait, mot pour mot | En-tête : « Le côté serveur de 5.1 à 5.3 a été rejoué… sans ses écrans ni un iPhone. » |
| **14. Ligne 344** | Fait, fondu avec V4 | Partie 3. |
| **15. Les durées** | Fait, fondu avec V9 | Partie 3. |
| **16. 5.3, geste 5, après 18h** | Fait, mot pour mot | Avec l'écran « En attendant 18h » ▲. |
| **17. 5.3, deux comptes Apple, un ▲** | Fait, mot pour mot, plus le fait du brief | Geste 2 : ▲ après « Se déconnecter ». Geste 3 : « à l'adresse de votre compte développeur (1.10) ». Voir la partie 5 pour les deux comptes. |
| **18. La règle 2** | Fait, mot pour mot | Règle 2. |
| **19. Ligne 328, D-048 et D-052** | Fait, forme ajustée | Le texte de Cohérence est repris. La parenthèse, qui contenait deux phrases, devient deux phrases simples : « C'est une lecture de l'équipe : … (D-052, point 3). » Le sens est inchangé. |

## 3. Les cinq recoupements, fondus

1. **V4 et C14 (« Ce qui n'est pas encore sûr », l'installation).** Texte unique : « d'après sa documentation, Scalingo installe de lui-même à chaque envoi de l'équipe sur `mise-en-ligne`, pas au moment où vous branchez. Le premier jour, le code y est déjà : vous lancez donc sans doute l'installation à la main (5.1, geste 2) ; les envois suivants partiront seuls. Jusqu'à la sortie, aucune vérification de GitHub ne la retient. Aucun écran de Scalingo n'a été vu. » La phrase « les envois suivants partiront seuls » vient de la répétition (E2).
2. **V9 et C15 (2 h 45).** « environ 2 h 45 de gestes… le détail des gestes ajoute trois quarts d'heure ». Ajout, d'après l'état réel : « Il vous en reste environ 1 h 10 », soit 20 + 15 + 35 minutes.
3. **V5, C7 et C8 (le cas 42501).** Une puce titrée « Le cas auquel nous nous attendons », suivie de quatre gestes numérotés : `MODE_ROLES=repli`, redémarrer, lire « repli » puis « pret », envoyer une capture. On n'y voit que les lignes qui commencent par `{"evenement"`, prises dans l'onglet **Logs** seulement, jamais dans **Environment** (« qui montre vos clés »). Si l'écran montre des lignes de Scalingo ▲, il ne prend que celles-là, ou écrit « 42501 ». La puce dit aussi : « les vôtres sont bonnes, le serveur s'est arrêté avant d'en retenir l'empreinte (encadré ci-dessous) ». Le renvoi pointe vers l'encadré sur `CLE_REPONSES`, qui parle de l'empreinte. Fait vérifié dans `principal.ts` : le témoin des clés vient après `installerBase`, où naît le 42501.
4. **V6 et C5 (`PREMIER_JOUR`).** Un seul repère partout : « commencer 5.2 » (3.7, 5.2, 5.3, 5.4, partie 6). Début de 5.2 : « le message de l'équipe vous donne la date à écrire, déjà contrôlée avec les textes, si vous commencez 5.2 le jour même avant 16h30 ; sinon, écrivez-nous avant de commencer. Onglet **Environment**, écrivez-la à la place de l'ancienne et enregistrez, avant d'ajouter les clés ». 3.7 finit sa deuxième puce par « Le jour venu, l'équipe vous écrit la date exacte. » Le sommaire et la partie 6 suivent : la ligne « Vous posez les clés un autre jour que prévu » devient « Vous commencez 5.2 plus tard que ne le prévoit le message de l'équipe », et l'équipe donne la nouvelle date. Le porteur ne calcule plus rien.
5. **V8 et C4 (l'« allez-y »).** Le paragraphe « Jusqu'à la sortie… » vient juste sous « > Allez-y. ». Puis « Partie 2 faite. », suivi de la phrase de Cohérence : « Ce message n'est pas un « allez-y »… ». L'encadré du haut et le sommaire le redisent en une demi-ligne.

## 4. Les trois ajouts

1. **La ligne de démarrage `RESPONSABLE…`.**
   - **Ce que dit le code.** La ligne est `{"evenement":"reglages","detail":"reglages incomplets","manquants":[…]}`. Elle ne contient que des noms, jamais de valeur : `assainir` ne garde que les noms qui suivent `^[A-Z][A-Z0-9_]{0,63}$` (`journal.ts`). Elle s'écrit au démarrage du jeu (`principal.ts`, l. 96-97), avant la base, donc aussi dans le cas 42501. Un réglage présent mais hors de ses règles (longueur, signes interdits, forme d'adresse) compte comme manquant (`config.ts`, l. 258-278). Il est alors nommé deux fois : dans la ligne générale, avec les noms `GOOGLE_`, et dans cette ligne-ci. Sans `RESPONSABLE`, la carte d'accord n'est pas servie ; sans l'un des trois, `/confidentialite` répond 503.
   - **5.2, geste 6.** Une puce donne la ligne en exemple, dit ce qu'elle veut dire, ce qui ne marche pas (la carte d'accord ou la page publique), et le geste à faire : corriger chez Scalingo comme en 3.7, enregistrer, redémarrer, vérifier que la ligne ne revient pas, sinon nous écrire ses noms. La puce précédente renvoie à celle-ci pour les noms en `RESPONSABLE`. Son exemple `RESPONSABLE_CONTACT` est retiré : il menait à « écrivez-nous », alors que le porteur peut corriger seul.
   - **5.1, adapté.** En mode préparation, le serveur n'écrit que « mode preparation » (`principal.ts`, l. 21-22 et 73 ; `preparation.ts`, l. 10). La ligne `RESPONSABLE…` ne peut donc pas apparaître en 5.1. Le geste 3 de 5.1 dit seulement : « Le journal ne dit encore rien de vos réglages de 3.7 : sans ses clés, le serveur ne les relit pas. S'il en manque un, `RESPONSABLE…` compris, une ligne le dira en 5.2 (geste 6). » Je n'ai pas suivi la suggestion de `sortie-corrections-finales-code.md` (point 2 : « retourner à la partie 6 ») : le porteur pose ces réglages lui-même et peut les corriger sans aller-retour.
2. **Le Bloc-notes de Windows 11 (5.1, geste 5, ▲).** Une minute, sur le PC : ouvrir le Bloc-notes ; s'il montre une clé (un texte qui commence par « -----BEGIN PRIVATE KEY----- », ou une longue suite de signes), fermer l'onglet et choisir **Ne pas enregistrer**, pour chacun, puis fermer. La dernière phrase rassure sans rien promettre qu'on ne sache : « C'est du ménage : vos clés restent dans votre gestionnaire. » C'est le geste 5, après la minute sur l'iPhone : les gestes 1 à 4 gardent leur numéro, que 5.3 cite (« 5.1 (geste 4) »). **Adaptation** : une ligne de la partie 2, après `ASC_CLE_P8` : « Fermez le Bloc-notes sans enregistrer. S'il garde l'onglet de la clé, refermez-le comme en 5.1, geste 5 ▲. » Le porteur ouvrira la clé de 1.11 dans le même Bloc-notes, après 5.1 : le même risque revient.
3. **Le mois de préavis (C2).** Fait, mot pour mot, aux deux endroits (partie 2, écart 2).

## 5. Les faits du brief, et où ils sont écrits

| Fait | Où dans le guide |
|---|---|
| Partie 1 faite, sauf 1.11 | Encadré du haut ; sommaire (« Jour 1 (**fait**) ») ; tête de la partie 1 (« **Fait, sauf 1.11** »). |
| Partie 3 faite | Encadré ; sommaire (**fait**) ; tête de la partie 3 (« **Fait.** … Juste avant 5.2, vous y changerez `PREMIER_JOUR` (3.7). »). |
| Coffre `testflight`, règle `mise-en-ligne`, `APPLE_ID_EQUIPE` | Encadré ; partie 2 : « **Déjà fait** » au lieu de la phrase conditionnelle ; le point 5 dit « trois fois, pour les trois lignes `ASC_…` » ; la ligne `APPLE_ID_EQUIPE` du tableau dit « déjà rangé ». Les points 1 à 4 restent pour mémoire : `plan-b-signature.md` (l. 146) y renvoie. |
| Demande 1.9 le lundi 21 au soir ; 48 heures le mercredi 23 au soir | 1.9 (« Fait le lundi 21 décembre au soir. ») ; encadré de 1.9 ; fin de 5.1 ; partie 6 ; encadré du haut. |
| Deux comptes Apple (iPhone : adresse professionnelle ; développeur : adresse personnelle) | 5.3, geste 2 : les deux comptes dits sans détour, puis « TestFlight suit le compte des achats » (`sortie-iphone.md`, partie 8, cité par Cohérence, B.4). Geste 4 : « Continuer avec Apple » prend le compte de l'adresse professionnelle, et le compte Elenchos lui sera lié : c'est la conséquence que Cohérence (B.4) demandait de dire. Aucune adresse n'est écrite. |

## 6. Les mots d'écran de Scalingo et d'Apple (Back-end)

- **Le bouton de l'installation à la main : « Trigger deployment » ▲.** Ni `sortie-repetition-scalingo.md` ni le pas-à-pas du test de 18h ne le nomment. La copie de la documentation de Scalingo sur laquelle la répétition s'appuie le nomme : dépôt public `Scalingo/documentation`, copie du 21 décembre 2026, guides « Logstash » (mis à jour le 31 juillet 2025) et « OpenSearch Dashboards ». Elle dit : « Click on the **Deploy** tab », « Click on **Manual deployment** in the left menu », « Click the **Trigger deployment** button ». Le guide écrit donc « ouvrez **Manual deployment**, dans la colonne de gauche de **Deploy** : branche `mise-en-ligne`, puis le bouton **Trigger deployment** ▲ (son nom dans la documentation de Scalingo) ». Le ▲ reste : personne n'a vu l'écran.
- **La liste des installations : ▲, sans nom.** Aucune source ne nomme cette partie de l'onglet **Deploy**.
- **« Generate API Key » à la place de « Request Access » : ▲.** 1.11 nomme déjà **Generate API Key**, d'après le relevé de Front-end du 16 octobre. Mais qu'il remplace **Request Access** après l'accord, aucune source ne le dit.

## 7. Autres adaptations, au-delà de la lettre

- **Le titre de l'encadré est daté**, pas « Demain » (correction 1).
- **« 5.1 faite » à la fin de 5.1** (correction 2).
- **La phrase du gestionnaire au geste 1 de 5.2** (correction 7).
- **Le Bloc-notes rappelé en partie 2** (ajout 2).
- **Le titre de 5.1** : « puis deux minutes de vérifications (le jour J, mardi 22 décembre, 20 min, 0 €) ». La ligne du sommaire ajoute « et une dans le Bloc-notes ».
- **« Ce qui a changé depuis la première version »** : l'ancien « État » y est rangé tel quel, sauf la dernière phrase. « `PREMIER_JOUR` se relit juste avant 5.2 » y devient « l'équipe vous en donne la date juste avant 5.2 », pour ne pas contredire la fusion 4.

## 8. Les renvois, revérifiés

- **Les sections citées existent toutes** : 1.1 à 1.11, 3.1 à 3.7, 5.1 à 5.4, et les parties 2, 4 et 6.
- **Les gestes cités sont les bons** :
  - 5.1, geste 2 (l'installation à la main, cité deux fois) ;
  - 5.1, geste 4 (le compte géré, cité en 5.3) ;
  - 5.1, geste 5 (le Bloc-notes, cité en partie 2) ;
  - 5.2, geste 1 (cité par la partie 6), geste 2 (cité au geste 1) ;
  - 5.2, geste 5 (le redémarrage, cité aux gestes 6 et 7 et par la partie 6) ;
  - 5.2, geste 6 (cité en 5.1, au geste 7 et par la partie 6), geste 7 (cité au geste 6) ;
  - 5.3, geste 6 (cité au geste 5).
- **Les autres renvois** :
  - « (1.10) » en 5.3 : c'est le groupe de testeurs, où le compte développeur est invité ;
  - « encadré ci-dessous » dans le cas 42501 : c'est l'encadré sur `CLE_REPONSES`, qui parle de l'empreinte ;
  - « encadré de 1.9 » dans la partie 6.
- **Les messages de l'équipe ont les mêmes mots partout** : « Le code est sur mise-en-ligne » et « Elenchos est dans TestFlight » (encadré et 5.1 ou 5.2), « 5.1 faite. » (encadré et 5.1), « Partie 2 faite. » (encadré, sommaire, 5.1, partie 4).
- **`plan-b-signature.md` reste juste**, relu après ses dernières corrections (commit `28a5e37`) : 48 heures, 11 gestes, environ 55 minutes, « on passe au plan B », mot de passe pour app. Ses renvois au guide tiennent : « gestes 1 à 4 de la partie 2 », « règle 3 du guide » (qui couvre maintenant la fabrication, écart 3), « 5.1 s'il n'est pas fait, puis 5.2 et 5.3 », « remettez `PREMIER_JOUR` comme le dit 3.7 ».
- **Rien d'interdit n'est écrit** : ni adresse, ni téléphone, ni nom de modèle, ni sujet de texte, ni nom de député (vérifié par recherche).

## 9. Pour l'orchestrateur

- **Les mots exacts à employer demain** : « Le code est sur mise-en-ligne ». Puis, le jour venu : « Elenchos est dans TestFlight. `PREMIER_JOUR` : 2026-12-JJ si vous commencez 5.2 aujourd'hui avant 16h30 ; sinon, écrivez-nous avant de commencer. » C'est le message type de V6 ; D-077 point 4 le prévoit désormais.
- **V12** : le QCM de ratification de D-077 doit partir avec le guide ou avant lui. Le guide écrit « à ratifier » pour les points 1, 4 et 7.
- **V7** : préparer avec Front-end la réponse à « gestionnaire sur iPhone seulement ».
- **À lever, sans urgence : 3.3 (Scalingo relié à GitHub).** Le brief dit « partie 3 » faite ; sa parenthèse ne cite pas 3.3, dont dépend le geste 1 de 5.1. J'ai suivi « partie 3 ». Si 3.3 n'est pas faite, le geste 1 de 5.1 échouera visiblement (aucun dépôt proposé), et le porteur s'arrêtera.
- **`FIN_DU_TEST` et `COMPTE_PORTEUR` chez Scalingo : risque faible.** L'essai a commencé le 21 décembre (`sortie/echeances.md`). La partie 3 a donc été faite avec une version du guide du 21 décembre, et toutes ces versions disent de ne pas les poser. 3.7 dit de les supprimer avant 5.1 s'ils y sont. Je n'ai pas ajouté de geste de contrôle : le brief n'en demande pas.
- **Hors brief, non touché** : la nuance « passe » ou « propose » pour le plan B, et « chez Apple et chez GitHub » contre « sur votre PC » (Cohérence, C, « sans gravité ») ; le fait de la l. 379, la fabrication pour le simulateur prouvée en octobre, à trancher par Front-end (Cohérence, E).

## 10. Décisions antérieures touchées

- **Aucune par cette passe.** Le guide applique D-077 point 4 dans sa version alignée (le repère est le début de 5.2, et l'équipe donne la date). Il applique aussi D-075 point 2 (règle 3), D-076 point 4 (l'adresse), D-077 point 7 (le préavis) et D-063 (le mois de 26 €).
- **Les 48 heures restent un choix d'équipe, pas une décision**, comme le disait le rapport précédent.

## 11. Limites et doutes

- **Écrans jamais vus** : rien n'a été vu chez Scalingo, chez Apple, sur un iPhone ni sous Windows. « Trigger deployment » vient de la documentation, pas de l'écran.
- **Le Bloc-notes de Windows 11** : qu'il garde les onglets non enregistrés vient de la mémoire de l'équipe, pas d'une page de Microsoft (▲). Le geste est sans risque dans les deux cas.
- **La ligne `RESPONSABLE…`** est lue dans le code et ses tests (`demarrage-blancs.test.ts`), pas vue chez Scalingo. Scalingo peut intercaler ses propres lignes.
- **5.3, geste 2** : changer le compte des achats n'est peut-être pas nécessaire (désaccord déjà noté dans le rapport précédent). Le texte le présente comme le chemin sûr.
- **Longueur** : le geste 6 de 5.2 a maintenant cinq puces, mais chaque cas est nommé en gras et le cas 42501 est découpé en gestes. C'est le premier endroit à observer quand le porteur fera 5.2.
- **À observer demain avec le porteur** : s'arrête-t-il seul après 5.1 ? Trouve-t-il **Manual deployment** et le bouton ? Le Bloc-notes montre-t-il un onglet resté ouvert ?
