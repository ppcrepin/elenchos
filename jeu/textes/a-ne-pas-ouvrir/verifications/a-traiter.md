# À traiter (orchestrateur)

*Mis à jour le 22 décembre 2026 par le onzième agent Contenu : T25 entrée au jour 21 ; vague 10 revenue (fidélité, annotation, relevé, recoupement) ; T33 retouchée d'après le rapport n° 9, annotation de reprise prête ; notes de T30 mises à jour ; jours 24 et 25 écrits (T34, T35), vague 11 prête à lancer ; jours 26 et 27 encore ouverts, voir plus bas. Détail dans `ETAT.md`, section « onzième agent ». Reste ici ce qui attend quelqu'un d'autre que Contenu.*

## Pour allonger le lot (dernier texte du lot scellé, rang 21 : dimanche 10 janvier à 18h avec P = 21, lundi 11 janvier avec P = 22)

- **Jour 21 : T25, entrée** (22 décembre 2026). Clés ajoutées : `C16:T25:d3e99a75:raisons[0].depute.elision`, `C16:T25:d3e99a75:raisons[1].depute.elision` (15 clés). Contrôles P = 21 et P = 22 (`--lancement --comptes`) et `npm run -s controle` : OK. Hors des vérifications : le titre, « à juger aussi par UX » (comme T28).
- **Jour 22 : T33 (`source/en-attente/T33-6615.json`), retouchée ; reste une annotation de reprise.**
  - Résultats de la vague 10 : annotation à l'aveugle, 5 éléments, **0 écart** (avant retouches) ; relevé indépendant, 10 écarts, **aucun de fait** (forme de la réponse, et l'étape « navette » du texte là où le format écrit « aucune » pour un amendement rejeté ; fiche et clé justes ; verdict en bas de `vague-10/releve/comparaison.txt` ; feuille du relevé corrigée pour la suite dans `outils/paquets.py`) ; recoupement, **libre** (`recoupement/resultat-7-2026-12-22.md`) ; fidélité, rapport n° 9 : six retouches à l'écran.
  - Retouches faites mot pour mot (lignes 1, 2, 3 ; r1, r3, r4) et notes mises à jour, en une passe.
  - **À lancer : l'annotation de reprise à l'aveugle**, `vague-10/annotation-reprise/` : `paquet-textes.md` (texte entier), `paquet-raisons.md` (r1, r3, r4) ; la clé `cle.json` ne va jamais à l'annotateur, qui n'ouvre pas non plus `vague-10/annotation/` (mêmes codes). Sans écart, T33 entre au jour 22 ; aucune clé attendue (empreinte `799d4348` à l'essai).
- **Jour 23 : T30 (`source/en-attente/T30-8308.json`), prête, n'entre qu'après T33.** Annotation de reprise : 3 éléments, **0 écart** ; fidélité (rapport n° 9) : **OK**, trois notes mises à jour, rien à l'écran. À l'entrée, une clé : `C16:T30:cd213e86:raisons[3].depute.elision`. **Avant le jour 23 (12 ou 13 janvier) : relire le dossier** (promulgation, saisine, article 11 bis A) ; **si la loi est promulguée avant le 1er janvier 2027**, appliquer à la ligne 1 le remplacement tenu prêt (note « Suite » ; le texte repasse alors l'annotation). Ce rappel n'a pas de gardien nommé : à confier.
- **Pourquoi T30 n'est pas au jour 22** : le même député porte une raison de T30 et une de T25 ; voisines, elles rompraient D-073 point 8.
- Essai sur copie (T25, T33 retouchée, T30) : 0 bloquant ; serveur OK pour P = 21 et P = 22 avec la clé de T30. Le lot irait au **jour 23 : mardi 12 janvier à 18h avec P = 21, mercredi 13 janvier avec P = 22**.

## Jours 24 à 27 : deux fiches écrites (vague 11 à lancer), deux jours encore ouverts

- **Jour 24 : T34 (`source/en-attente/T34-10090.json`)**, « décision locale ou décision nationale », sens 1 (amendement rejeté). Ni la clé `SO:5` ni un septième texte (D-074 point 3) n'ont servi. **Question pour l'orchestrateur** (aussi au point 6 de la fidélité) : deuxième texte du dossier de T09 (jour 6) ; la mesure n'est nommée par aucune ligne de T09, mais la ligne 1 de T09 parle du même mouvement. Même mesure ou non ? Sort à relire avant le jour 24 (mercredi 13 janvier avec P = 21, jeudi 14 avec P = 22) : le texte est encore en navette.
- **Jour 25 : T35 (`source/en-attente/T35-6229.json`)**, « sécurité ou liberté », sens 0 (article adopté). Deuxième et dernier texte du dossier de T11 (jour 7). **La décision du Conseil constitutionnel (n° 2026-906 DC, « conforme avec réserve ») n'a pas pu être lue** (site non joignable de la session Contenu) : la fidélité doit dire si l'article est censuré ou porte la réserve (point 19).
- **À lancer, vague 11** (`verifications/vague-11/`, même forme que la vague 10), les quatre en parallèle :
  - fidélité : `fidelite/a-verifier.md` (28 points) et `fidelite/fiches-en-attente.md` ;
  - annotation à l'aveugle : `annotation/paquet-textes.md` (2 textes) et `annotation/paquet-raisons.md` (8 raisons) ; la clé `annotation/cle.json` ne va jamais à l'annotateur ;
  - relevé indépendant : `releve/feuille-votes.md` (2 scrutins ; nouvelle formulation de l'étape « au sens du jeu » et de l'auteur) ; la clé `releve/cle-votes.json` reste à part ;
  - recoupement avec les essais : `recoupement/liste.md` (2 lignes neuves).
- **Ordre d'entrée** : T33 (jour 22), T30 (jour 23), puis T34 (jour 24) et T35 (jour 25), chacune après ses vérifications. À l'entrée de T34, la clé `C24:lot:-:tension:L:0` devient `C24:lot:-:tension:L:1` ; à celle de chacune, retirer de `source/cases-prevues.json` la case qu'elle remplit (`ETAT.md`, section 4). Essai sur copie des jours 21 à 25 : 0 bloquant ; serveur OK pour P = 21 et P = 22 avec ces clés.
- **Jours 26 et 27 : aucune fiche.** Après T34, un amendement rejeté de plus ne passe la règle de forme (C21) qu'après un amendement adopté ; un article adopté ou un texte entier adopté de plus ne passe pas ; la commission des affaires sociales est pleine jusqu'au jour 28. Candidats lus et écartés, et pistes : `ETAT.md`, section 4. Avec T33 à T35, le lot irait au **jour 25 : jeudi 14 janvier à 18h avec P = 21, vendredi 15 janvier avec P = 22**.

## À ratifier ou à savoir

- **Deux questions du rapport de fidélité n° 9** : (1) T33 r3 et T30 r4 sont deux raisons « contre » dont l'orateur donne une autre raison à son vote (l'origine de l'amendement, la méthode) ; rien de faux ; faut-il une règle qui le borne ? (2) Pour T33, l'argument le plus solide du « contre » n'est dit que par le ministre, sans groupe : même question que pour les rapporteurs (rapport n° 7), à poser une fois.
- **T05 au jour 16** (s'ouvre le 5 ou le 6 janvier) n'entre que par « quatre textes par loi de budget » (D-074 point 5, arbitrage de l'équipe, à ratifier ; B3) : si le porteur renverse B3, T05 est remplacée avant de s'ouvrir.
- **T26 (jour 15)** : texte encore au Sénat ; sort à relire avant le 4 janvier (D-073 point 7).
- **T27 (jour 18)** : texte encore au Sénat ; sort à relire avant le 7 janvier (note « Suite »).
- **T29 (jour 20)** : troisième lecture à l'Assemblée (texte n° 3613, déposé le 10 décembre 2026) ; sort à relire avant le 9 janvier (note « Suite »).
- **T02 (entrée 2)** : proposition de loi au Sénat depuis le 3 décembre 2026 ; sort à relire avant le 10 janvier.
- **T30 (jour 23)** : loi adoptée par les deux assemblées ; promulgation, saisine du Conseil constitutionnel et sort de l'article 11 bis A à relire avant le 12 janvier.
- **C23 depuis l'entrée de T25** : « solidarité ou responsabilité » est à 3 sens 0 pour 1 sens 1 sur la première fenêtre ; note confirmée par Contenu (la table finit à 4 pour 4 sur 56 jours ; le serveur ne relève rien en lancement). Les prochains textes de cette tension doivent être de sens 1.

## Pour Back-end

- Rien. Contenu confirme deux lectures : `GRANDES_TENSIONS` est bien la liste des quatre grandes tensions du plan du lot ; les résolutions sans commission n'ont pas l'exception du septième texte.
