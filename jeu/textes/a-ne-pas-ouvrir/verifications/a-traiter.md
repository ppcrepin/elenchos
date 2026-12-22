# À traiter (orchestrateur)

*Mis à jour le 22 décembre 2026 par le dixième agent Contenu : T31 et T32 retirées ; T30 retouchée (rapport n° 8) et r2 remplacée ; ordre voulu des jours 21 à 23 : T25, T33, T30 ; le jour 24 reste bloqué. Détail dans `ETAT.md`, section « dixième agent ». Reste ici ce qui attend quelqu'un d'autre que Contenu.*

## Pour allonger le lot (dernier texte du lot scellé, rang 20 : samedi 9 janvier à 18h avec P = 21, dimanche 10 janvier avec P = 22)

- **Jour 21 : T25 (`source/en-attente/T25-6900.json`), prête maintenant.** Toutes ses vérifications sont faites (la reprise du titre, vague 7, est revenue sans écart). À l'entrée, deux clés à ajouter à `confirmations.json` : `C16:T25:d3e99a75:raisons[0].depute.elision` et `C16:T25:d3e99a75:raisons[1].depute.elision` (empreinte à reprendre de l'outil si elle a changé).
- **Jour 22 : T33 (`source/en-attente/T33-6615.json`), vague 10, quatre paquets prêts** dans `vague-10/` :
  - `fidelite/a-verifier.md` (17 points, dont 4 pour T30) et `fidelite/fiches-en-attente.md` ;
  - `annotation/paquet-textes.md` et `annotation/paquet-raisons.md` ; la clé `annotation/cle.json` ne va jamais à l'annotateur ;
  - `releve/feuille-votes.md` ; la clé `releve/cle-votes.json` reste à part, pour la comparaison ;
  - `recoupement/liste.md` : une ligne neuve (6615) en tête.
- **Jour 23 : T30 (`source/en-attente/T30-8308.json`)**, deux retours à attendre :
  - l'annotation de reprise à l'aveugle, `vague-9/annotation-reprise/` (texte, r1, r2 ; clé `cle.json` à part) ;
  - la fidélité de la nouvelle r2 (points 14 à 17 du paquet de la vague 10).
  À l'entrée, une clé : `C16:T30:cd213e86:raisons[3].depute.elision`.
- **Pourquoi T30 n'est plus au jour 22** : le même député porte une raison de T30 et une de T25 ; voisines, elles rompraient D-073 point 8.
- Avec les trois, le lot irait au **jour 23 : mardi 12 janvier à 18h avec P = 21, mercredi 13 janvier avec P = 22**.

## Jour 24 : bloqué

Après une nouvelle recherche, aucun texte propre dans les tensions permises ce jour-là :
- « solidarité ou responsabilité » est possible hors affaires sociales seulement, cette commission ayant six textes avec T25 ;
- « égalité ou mérite », « décision locale ou décision nationale » et « précaution ou innovation » sont possibles ;
- « tradition ou changement » est exclu, T30 étant au jour 23.

La clé `SO:5` n'est pas posée : aucun texte « ouverture » propre n'existe. Aucun septième texte n'est posé (D-074 point 3 sans objet). Les jours 25 et suivants ne viennent qu'après le jour 24 ; une piste « sécurité, sens 0 » pour le jour 25 est notée dans `ETAT.md`.

## À ratifier ou à savoir

- **T05 au jour 16** (s'ouvre le 5 ou le 6 janvier) n'entre que par « quatre textes par loi de budget » (D-074 point 5, arbitrage de l'équipe, à ratifier ; B3) : si le porteur renverse B3, T05 est remplacée avant de s'ouvrir.
- **T26 (jour 15)** : texte encore au Sénat ; sort à relire avant le 4 janvier (D-073 point 7).
- **T27 (jour 18)** : texte encore au Sénat ; sort à relire avant le 7 janvier (note « Suite »).
- **T29 (jour 20)** : troisième lecture à l'Assemblée (texte n° 3613, déposé le 10 décembre 2026) ; sort à relire avant le 9 janvier (note « Suite »).
- **T02 (entrée 2)** : proposition de loi au Sénat depuis le 3 décembre 2026 ; sort à relire avant le 10 janvier.
- **T30 (jour 23)** : loi adoptée par les deux assemblées ; promulgation, saisine du Conseil constitutionnel et sort de l'article 11 bis A à relire avant le 12 janvier.
- **C23 à l'entrée de T25** : « solidarité ou responsabilité » passe à 3 sens 0 pour 1 sens 1 sur la première fenêtre. Le cas est déjà au lot pour deux autres tensions ; il ne bloque pas en mode lancement.

## Pour Back-end

- Rien. Contenu confirme deux lectures : `GRANDES_TENSIONS` est bien la liste des quatre grandes tensions du plan du lot ; les résolutions sans commission n'ont pas l'exception du septième texte.
