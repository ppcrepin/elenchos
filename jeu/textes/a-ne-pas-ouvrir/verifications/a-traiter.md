# À traiter (orchestrateur)

*Mis à jour le 22 décembre 2026 par le douzième agent Contenu : T33 et T30 entrées (jours 22 et 23) ; vague 11 toute revenue, retouches du rapport de fidélité n° 10 faites, annotation de reprise prête ; feuille du relevé corrigée ; note « Suite » de T11 ; règle d'équipe proposée ; T36 écrite pour le jour 26, paquets de la vague 12 prêts ; jour 27 sans fiche (changement de règle le plus petit : C21, D-041, non appliqué). Détail dans `ETAT.md`, section « douzième agent ». Reste ici ce qui attend quelqu'un d'autre que Contenu.*

## Le lot (dernier texte, rang 23 : mardi 12 janvier à 18h avec P = 21, mercredi 13 janvier avec P = 22)

- **Jour 22 : T33 (6615), entrée** le 22 décembre 2026. Annotation de reprise : 4 éléments, 0 écart ; les six retouches du rapport n° 9 recomparées par programme à l'entrée, identiques octet pour octet. Aucune clé.
- **Jour 23 : T30 (8308), entrée** le 22 décembre 2026. Clé ajoutée : `C16:T30:cd213e86:raisons[3].depute.elision` (**16 clés**). Dossier relu à l'entrée : ni promulgation ni décision du Conseil constitutionnel ; ligne 1 inchangée.
- Contrôles P = 21 et P = 22 (`--lancement --comptes`, et avec `--organes`) et `npm run -s controle` : **OK**. `docs/etape-6/sortie/echeances.md` (« Les textes devant soi ») mis à jour : 23 jours couverts.
- **T30, à relire avant le jour 23 (12 ou 13 janvier)** : promulgation, saisine du Conseil constitutionnel, sort de l'article 11 bis A ; **si la loi est promulguée avant le 1er janvier 2027**, appliquer à la ligne 1 le remplacement tenu prêt (note « Suite » ; le texte, déjà au lot et pas encore ouvert, repasse alors l'annotation). Ce rappel n'a pas de gardien nommé : à confier.

## Jours 24 et 25 : T34 et T35, retouchées après le rapport de fidélité n° 10 ; en attente de leur annotation de reprise

- **Vague 11 toute revenue** : annotation à l'aveugle, 10 éléments, **0 écart** ; recoupement, 10090 et 6229 **libres** ; relevé indépendant, 3 écarts de forme, aucun de fait (feuille corrigée dans `outils/paquets.py`) ; **fidélité, rapport n° 10 : OK avec corrections**, aucune fiche à remplacer.
- **Retouches du rapport n° 10 faites mot pour mot** (`ETAT.md`, douzième agent, section 3) : T34 r2 et r4, et ses notes (dont les alinéas 16 à 40 et la première signataire du n° 981 rectifié) ; T35 titre, lignes 1 à 3 (ligne 2 datée : « En avril 2026, … »), r2, et ses notes (dont la seconde mesure de l'article). Non appliquées : la variante facultative du titre de T34 ; la ligne 1 de T34 tenue prête (note « Ligne 1 tenue prête », seulement si la loi est promulguée avant le jour 24). Essai sur une copie : 0 bloquant, serveur OK pour P = 21 et P = 22.
- **À envoyer : l'annotation de reprise à l'aveugle**, `vague-11/annotation-reprise/` : `paquet-textes.md` (T35, texte entier) et `paquet-raisons.md` (T34 r2 et r4 ; T35 r2) ; `cle.json` reste à part. L'annotateur n'ouvre pas `vague-11/annotation/`. **T34 et T35 n'entrent pas avant qu'elle passe.**
- **Point 6, la question de l'orchestrateur : réglée par le rapport n° 10 : garder T34** (même dossier que T09, mais T34 ne fait pas relire T09 et ne pose pas la même question ; l'effet « vote deviné » est faible).
- **T35 : la décision n° 2026-906 DC reste à lire** (point 19 ; site du Conseil refusé à Contenu comme à la vérification). Le rapport n° 10 laisse deux voies : quelqu'un qui a accès au site lit la décision et cherche « L. 228-2 » (dix minutes), **ou l'orchestrateur accepte d'entrer T35 avec la ligne 2 datée**, vraie dans les deux cas, et le « non vérifié » en note. **Décision à prendre par l'orchestrateur.** Dans la même lecture, chercher « 706-25-23 » pour T11 (jour 7 ; note « Suite » ajoutée, constat du point 20).
- **Ordre d'entrée** : T34 (jour 24), puis T35 (jour 25), chacune après sa reprise. À l'entrée de T34, la clé `C24:lot:-:tension:L:0` devient `C24:lot:-:tension:L:1` ; à celle de chacune, retirer de `source/cases-prevues.json` la case qu'elle remplit (`ETAT.md`, onzième agent, section 4). Avec elles, le lot irait au **jour 25 : jeudi 14 janvier à 18h avec P = 21, vendredi 15 janvier avec P = 22**.
- **Règle d'équipe proposée** (`ETAT.md`, douzième agent, section 3, fin) : une raison n'est servie que si elle plaide la mesure du titre et si c'est le motif que l'orateur donne lui-même à son vote ; test en deux questions. T33 r3, T30 r4 et T35 r2 y échouent, T34 r4 passe. **À trancher par l'orchestrateur** ; Contenu recommande de l'appliquer à partir de la vague 12 sans retirer les trois fiches déjà vérifiées.

## Jour 26 : T36 écrite, en attente de la vague 12 ; jour 27 : aucune fiche

- **T36 (scrutin 3264)**, « indépendance ou ouverture », sens 0 : article 1er rejeté d'une proposition de loi sur l'indication de l'origine des aliments (30 octobre 2025). `source/en-attente/T36-3264.json`. **Paquets prêts à envoyer** : `verifications/vague-12/` (fidélité, 15 points ; annotation, clé à part ; relevé, clé à part ; recoupement). Entre après T35 (jour 25) et son retour de vague. Essai sur copie : 0 bloquant, serveur OK pour P = 21 et P = 22 avec une clé C16.
- **À savoir** : le onzième agent avait écarté ce scrutin (même jour de l'Assemblée que T12 ; sens 0). Aucune règle ne l'interdit et la table avait une case de ce sens ; la fidélité le juge (point 15). La case prévue est marquée « fiche écrite, en attente », pas retirée.
- **Jour 27 : aucun candidat propre** (lecture de 322 votes sur un article ou un texte et des amendements adoptés restants ; écartés nommés dans `ETAT.md`, douzième agent, partie 4). Le septième texte de D-074 point 3 n'aide pas : seule SR est ouverte parmi les grandes tensions, et son seul candidat des affaires sociales a une issue trompeuse. Aucun réordonnancement des jours 24 à 27 ne fait entrer un texte de plus.
- **À trancher, si l'on veut le jour 27 avant le jour 29** : le plus petit changement est une exception à C21 (**D-041**) admettant, dans la première fenêtre, un troisième texte entier adopté sur trois. T15 (vérifiée) pourrait alors entrer au jour 27 ; essai sur copie : seul C21 bloque. Non appliqué. Sinon, le lot s'arrête au jour 26 jusqu'à une nouvelle recherche.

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
