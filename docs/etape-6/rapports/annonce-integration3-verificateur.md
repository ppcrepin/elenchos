<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# L'annonce du jeu complet dans Chrome, la note et D-140 : le rapport du Vérificateur

## VERDICT

**OK avec corrections.** Le fond est juste et rien ne renverse une décision du porteur. Trois corrections sont à faire avant l'envoi (1 à 3). Les autres sont mineures.

Ce verdict suppose que les deux revues finales passent et que la condition 12 est vérifiée.

**NOTE DE CLARTÉ : 7/10.** L'annonce se lit sans connaître le projet et ses sections sont nettes. Elle reste longue, environ 1 000 mots, et les coupes sans perte n'en rendent qu'une centaine.

## Vos quatre questions

- **Complète au sens de D-102 point 2 ?** Oui, à trois manques près : corrections 1, 3 et 8. Recoupée avec le relevé de Front-end (`docs/etape-6/rapports/annonce-integration3-frontend.md`, partie 1), toutes les nouveautés y sont. Les coupes d'UX (Le Fidèle, le défi arrêté d'un joueur inscrit) tiennent sous « Le reste ne se voit pas, ou à peine ».
- **Les QCM ?** Justes sur le fond, mais incomplets dans la forme : corrections 2 et 4.
- **D-140 modifie-t-il des décisions sans le dire ?** Non pour les points 1, 2, 3 et 7, qui nomment chaque lettre modifiée. Deux réserves : corrections 5 et 6.
- **D-082 ?** Tenu : aucun code ni numéro dans le corps, renvois à la fin. Une phrase porte trois idées (correction 9). Les coupes possibles sont listées plus bas.

## Les corrections de Cohérence (jet 3) dans le jet 6

Toutes appliquées : écarts 1 à 9 et 12, les quatre coupes, « sans son nom », et les deux statuts de la note (« forme à confirmer », « Pour l'équipe »). L'écart 10 est fermé par D-140. L'écart 11 est fermé sur trois de ses quatre points : huit changements et la ligne des Logs, confirmés sur `6c33a7e` ; « Effacer » avec une session perdue, corrigé (`integration3-partie4-ecrans-construit.md`, partie 2) ; la feuille en 360 × 640, qui tient (D-140 point 6). Reste « relue » : voir la condition 12.

## CORRECTIONS PROPOSÉES

### À faire avant l'envoi

**1. La note contredit l'annonce sur l'iPhone.**
- Actuel (note, « L'application iPhone d'aujourd'hui ») : « marche avec le nouveau serveur. Aucune nouvelle version n'est obligatoire. »
- Source : Juridique, `iphone-actuel-portrait-vu-juridique.md`, partie 1 : ce n'est acceptable que si le porteur est seul à l'avoir. L'annonce le dit, la note dit l'inverse sans condition.
- Proposé : « marche avec le nouveau serveur. Aucune nouvelle version n'est obligatoire tant que vous êtes seul à l'avoir : l'annonce dit pourquoi. »

**2. La condition d'Apple n'est demandée nulle part.**
- Actuel : le corps dit « et si aucune de ses versions n'est chez Apple, en relecture ou déjà acceptée ». Le QCM « iPhone » ne demande que qui a l'application. « Le moment » ne couvre que la relecture.
- Source : Juridique, condition 1 : le porteur confirme les deux. UX l'avait relevé (incertitude 6).
- Proposé, justification de « Moi seul (Recommandé) » : « Comme prévu le 23 décembre. À choisir seulement si aucune version de cette application n'est chez Apple, en relecture ou acceptée. Vous seul lisez alors la page fausse. »
- Proposé, « Quelqu'un d'autre aussi » : « Ou une version est chez Apple. La nouvelle application devient alors obligatoire dès la mise en ligne. D'ici là, on ne joue plus sur iPhone. »
- « Je ne sais pas » : garder la ligne d'UX.

**3. Le redémarrage juste avant 18h : un choix fait pour le porteur, dit nulle part.**
- Source : D-140 point 4 (« Un jour perdu par un redémarrage autour de 18h est accepté ») ; `integration3-partie4-construit.md`, limites : un serveur démarré après 17h45 perd les badges rares du soir. Ni l'annonce ni la note n'en parlent. Les redémarrages sont des gestes du porteur.
- Proposé, note, nouvelle puce dans « Cette mise en ligne » : « **Un redémarrage entre 17h45 et 18h** fait perdre les badges rares de ce soir-là. C'est voulu : un badge en moins vaut mieux qu'un badge sans annonce. Les heures interdites, de 17h30 à 18h30, l'évitent déjà. »
- Proposé, annonce, actuel : « Le premier peut arriver le soir même. » devient : « Le premier peut arriver le soir même, si la version est en ligne avant 17h30. »
- À ajouter à D-140 point 8, parmi les lignes à dire.

### Mineures

**4. Les deux QCM : les justifications et l'ordre.**
- Le brief ne donne que les libellés. CLAUDE.md veut une ligne par option.
- Proposé, « Oui, allez-y (Recommandé) » : « À choisir si personne ne joue dans Chrome et si Apple ne relit aucune version. Elle part au premier moment permis : hors 17h30 à 18h30, et pas du dimanche 18h au lundi 18h. » (forme du précédent, D-129.)
- Proposé, « Plus tard » : « Elle attend, prête. Rien n'est effacé d'ici là. »
- Poser « iPhone » d'abord, seule. « Le moment » ne se pose que si la réponse est « Moi seul » (UX, partie 3). Rendre la nouvelle application obligatoire reste à confirmer par Back-end : réglage ou code.
- Actuel, fin de l'annonce : « deux questions suivront : qui a l'application d'essai sur iPhone, et le moment. » Proposé : « une question suivra sur l'application d'essai, puis celle du moment. »

**5. D-140 point 4 : une phrase trop large.**
- Actuel : « Ne change ni la règle ni ce qui se révèle ».
- Un soir servi par l'ancienne version, ou perdu par un redémarrage, un badge mérité selon la règle 14 n'est pas révélé. C'est accepté, mais la phrase dit le contraire.
- Proposé : « Ne change pas la règle. Ce qui se révèle ne change que les soirs sans preuve (servis par l'ancienne version, ou perdus par un redémarrage) : un badge mérité n'y est pas donné. Coût accepté par délégation, dit au porteur. »

**6. D-140 : trois retouches de tenue.**
- Le titre dit « 24 décembre 2026 » ; le point 4 (la migration) et le point 7 sont du 25. Proposé : « 24 et 25 décembre 2026 ».
- Point 4, actuel : « La base reçoit donc sans doute huit changements, et non sept : à confirmer sur la tête finale. » Proposé, en précision datée : « Confirmé sur `6c33a7e` : huit, 0014 à 0021. »
- L'en-tête ne cite aucun passage du circuit pour les points 3 à 7. Y inscrire ce rapport, une fois recopié.
- Le point 6 modifie une maquette validée (D-014) et rend inexact le constat de la précision sous D-112. Sa ligne au porteur est renvoyée à l'annonce de l'iPhone : acceptable, puisque dans Chrome la feuille tient. À ne pas oublier.

**7. Deux listes de « deux » qui ne se recoupent pas.**
- Note : « Deux écrans attendent sa prochaine version » (la phrase quand le portrait est flou, l'invité au défi arrêté). Annonce : « Deux défauts y restent » (la phrase, les deux « le milieu »).
- Proposé, annonce : « Deux défauts s'y verront jusqu'à sa prochaine version ». Le défi arrêté ne concerne personne tant que le porteur est seul (Juridique, la suite) : ne pas l'ajouter.

**8. Les tempéraments paraissent aussi dans Moi.**
- Actuel : « Trois parties : Portrait, Titres, Historique. »
- Source : Front-end, partie 1 : en tête du portrait dans Moi.
- Proposé : « Trois parties : Portrait, Titres, Historique. Vos tempéraments sont en tête du portrait. »

**9. Une phrase à trois idées (D-082).**
- Actuel : « Cette version ne change pas le calcul du portrait, mais elle est la première à montrer la phrase de la semaine : nous lui étendons la règle que nous nous sommes donnée. Elle ne vous demande rien, et elle est maintenant écrite dans la note. »
- Proposé : « Cette version ne change pas le calcul du portrait. Mais elle est la première à montrer la phrase de la semaine. Nous lui étendons donc notre règle du dimanche. Elle ne vous demande rien. Elle est maintenant écrite dans la note. »

**10. « Le lendemain » sans repère.**
- Actuel : « Le lendemain, une ligne de l'onglet Logs dira combien de cercles sont partis ».
- Proposé : « Après ce nettoyage, une ligne de l'onglet Logs dira combien de cercles sont partis ».

### Ce qu'on peut couper sans perte

Dans cet ordre, environ 100 mots :
- **11 a.** « Chez Scalingo », la puce du mode « repli » (35 mots). La note le dit trois fois.
- **11 b.** Même section, la puce des pages ouvertes (30 mots). La note la porte dans « Le moment » et « Les pages déjà ouvertes ».
- **11 c.** La citation des messages de panne : garder « Les messages de panne raccourcissent. »
- **11 d.** « Je vous avais promis de les dire au moment de mettre en ligne. » : le titre de la section suffit.

Ne pas couper : l'effacement et son « allez-y » ; la condition de l'iPhone ; les trois choix faits pour lui ; la précision sur le message du 24 ; « Rien n'a été vu sur un vrai téléphone » ; la trace de 35 jours.

### Condition avant l'envoi

**12. « Elles sont faites et relues ».** Juridique a lu `a60aed4` et écrit : « Mon avis ne vaut pour la suite que si les fichiers du tableau ne changent pas. » La tête finale ajoute seize commits, dont deux fusions de la branche des écrans. Vérifier que `cercles.js`, `reglages.js`, `routes/reglages.ts`, `effacement.ts` et `emporter.ts` n'ont pas changé, ou que les revues finales les couvrent. Je n'ai pas pu le faire : je n'ai pas d'outil pour comparer deux versions.

## Les huit contrôles

1. **Exactitude.** Corrections 1, 3, 7 et 8. Le reste concorde : huit changements, la ligne des Logs, « vers 4h », le 27 décembre est bien un dimanche, les lignes de D-140 point 8 sont reprises mot pour mot.
2. **Décisions modifiées.** L'extension de la fenêtre du dimanche est dite, dans l'annonce, la note et D-140 point 2. Les trois choix par délégation portent « Vous pouvez revenir ». Réserves : corrections 3, 5 et 6.
3. **Décisions écartées (§10).** Rien à signaler.
4. **Lignes rouges (§9).** Passées une par une, aucune touchée. Le nombre de cercles effacés reste au porteur. Le mot aux proches ne sort pas du cercle.
5. **Sur-promesses.** Rien à signaler. « D'après le code » et « Rien n'a été vu sur un vrai téléphone » sont dits.
6. **Clarté.** 7/10. Mots à risque laissés : « mode repli », « curseur devenu net ». Le porteur les a déjà lus.
7. **Format.** Corrections 2 et 4.
8. **Niveau et circuit.** UX, Juridique, Game design, Back-end, Front-end et Cohérence ont contribué. Défaut de circuit : Cohérence a relu le jet 3, pas le jet 6, ni D-140 dans sa forme finale.

## CE QUI EST CORRECT

- L'ordre des sections et l'ouverture (« ne vaudra que pour cette version »).
- La section « Un effacement pour de bon », en entier.
- Les réparations de « Quitter », avec l'hypothèse dite comme telle.
- La section de l'iPhone, sa condition et ses sous-puces.
- Le mot aux proches et « Gardez « y compris les trois du tout début » ».
- La ligne sur la phrase de la semaine (« comptera », pas « sera annoncée »).
- Dans la note : « La règle », le contrôle, la règle 1 et la règle 4. Toutes les corrections de `note-mise-en-ligne-integration3-coherence.md` y sont.
- D-140 points 1, 2, 3 et 7.

## Décisions antérieures touchées par ce rapport

Aucune. Les corrections appliquent D-082, D-102 points 1 à 3, D-140 point 4 et l'avis de Juridique.

## Limites

- **Socle lu en partie**, faute de temps. Dans `docs/decisions.md` : D-082, D-102, D-112, D-115 point 22, D-121, D-122, D-125, D-129, D-138 à D-140, et des extraits de D-126. De `docs/projet.md` : les §9 et §10 seuls. Non lus : `docs/vision.md`, `docs/produit.md`, D-048, D-116 point 4, D-117 point 8, D-120 point 2, D-128 à D-137. Je les cite d'après les rapports de Cohérence et de Juridique.
- **Rapports non lus** : `integration3-partie4-revue-vu-annonce.md`, `note-mise-en-ligne-integration3-backend.md`, `annonce-integration3-backend.md`. « Trois tables nouvelles » dans la note n'est donc pas recoupé.
- **Aucun code lu.** Rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`.
- **Les justifications des QCM** : jugées sur celles d'UX (jet 2), le brief ne donnant que les libellés.
- **Le relevé de Front-end** date de `dfd20c8`. Une nouveauté d'écran arrivée après lui peut m'échapper.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts de la session principale.
- **À essayer avec de vraies personnes** : le mot aux proches lu par le père (« tensions », « tempéraments ») ; la section « Le moment » lue par le porteur, pour voir s'il comprend que la fenêtre du dimanche ne lui demande rien.

Fichiers :
- `(scratchpad de la session)/annonce-integ3-jet6.md`
- `docs/etape-6/sortie/note-mise-en-ligne.md`
- `docs/decisions.md` (D-140, l. 3564 à 3599)
- `docs/etape-6/rapports/annonce-integration3-frontend.md`
- `docs/etape-6/rapports/iphone-actuel-portrait-vu-juridique.md`
- `docs/etape-6/rapports/integration3-partie4-construit.md`
- `docs/etape-6/rapports/annonce-integration3-jet2-ux.md`
