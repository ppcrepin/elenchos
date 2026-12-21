# À traiter (orchestrateur)

*Mis à jour le 22 décembre 2026 par le neuvième agent Contenu : T28 (jour 19) et T29 (jour 20) sont entrées au lot ; T31, T30 et T32 (jours 21 à 23) sont écrites et attendent la vague 9 ; le jour 24 est bloqué. Détail dans `ETAT.md`, section « neuvième agent ». Reste ici ce qui attend quelqu'un d'autre que Contenu.*

## Pour allonger le lot (dernier texte du lot scellé, rang 20 : samedi 9 janvier à 18h avec P = 21, dimanche 10 janvier avec P = 22)

- **Jours 21 à 23 : vague 9, quatre paquets prêts** dans `vague-9/`, pour trois fiches (`source/en-attente/T31-10277.json`, `T30-8308.json`, `T32-6586.json`) :
  - `fidelite/a-verifier.md` (31 points) et `fidelite/fiches-en-attente.md` ;
  - `annotation/paquet-textes.md` et `annotation/paquet-raisons.md` ; la clé `annotation/cle.json` ne va jamais à l'annotateur ;
  - `releve/feuille-votes.md` ; la clé `releve/cle-votes.json` reste à part, pour la comparaison ;
  - `recoupement/liste.md` : trois lignes neuves (en-tête de la vague 9).
- **Ordre d'entrée** : T31 au jour 21, T30 au jour 22, T32 au jour 23 (deux « précaution ou innovation » ne se suivent pas). Si l'annotation lit T32 en « tradition ou changement » : T30 au jour 21, T31 au jour 22, T32 au jour 23.
- **À l'entrée de T30** : une clé à ajouter à `confirmations.json`, `C16:T30:e5913fdb:raisons[3].depute.elision` (« de Yannick Monnet », nom en Y) ; l'empreinte est à reprendre de l'outil si la fidélité retouche la fiche.
- **Deux points à trancher au retour de la fidélité** : le sort réduit de T30 (la loi finale garde l'imprescriptibilité pour les seuls viols sur mineurs, sans la partie civile : point 16) ; T31 vient du même débat que l'entrée 2 (point 11).
- Avec les trois, le lot irait au **jour 23 : mardi 12 janvier à 18h avec P = 21, mercredi 13 janvier avec P = 22**.

## Jour 24 : bloqué, une décision de l'orchestrateur

Après recherche large, aucun texte propre hors affaires sociales dans les quatre tensions permises ce jour-là. Deux voies, aucune prise par Contenu :

1. **D-074 point 3 (septième texte d'une commission si le plafond bloque une grande tension)** pour **5948** (fraudes sociales, « solidarité ou responsabilité », sens 1) : la règle est décidée, mais `construire.py` et `controle-textes.ts` ne la connaissent pas. Il faudrait l'accord de l'orchestrateur que le cas s'applique, puis Back-end (l'exception dans les deux outils), puis la fiche. Coût : affaires sociales à 7 textes sur 31 dans la première fenêtre.
2. **Une clé C24 `SO:5`** (comme EP:5), valable pour le seul jour 24 (la borne monte à 5 à 25 textes) : le jour 24 prendrait un texte « ouverture » (pistes 9939 et 2662, à écrire). Coût : un jour où une tension a un texte de plus que la borne.

Les jours 25 et 26 ne peuvent venir qu'après le jour 24.

## À ratifier ou à savoir

- **T05 au jour 16** (s'ouvre le 5 ou le 6 janvier) n'entre que par « quatre textes par loi de budget » (D-074 point 5, arbitrage de l'équipe, à ratifier ; B3) : si le porteur renverse B3, T05 est remplacée avant de s'ouvrir.
- **T26 (jour 15)** : texte encore au Sénat ; sort à relire avant le 4 janvier (D-073 point 7).
- **T27 (jour 18)** : texte encore au Sénat ; sort à relire avant le 7 janvier (note « Suite »).
- **T29 (jour 20)** : troisième lecture à l'Assemblée (texte n° 3613, déposé le 10 décembre 2026) ; sort à relire avant le 9 janvier (note « Suite »).
- **T02 (entrée 2) et T31 (jour 21)** : proposition de loi au Sénat depuis le 3 décembre 2026 ; sort à relire avant le 10 janvier.

## Pour Back-end

- Rien pour le lot tel qu'il est. Si l'orchestrateur retient la voie 1 du jour 24 : l'exception de D-074 point 3 (un septième texte par commission sur une fenêtre de 28 jours) dans C25, côté `construire.py` et côté `controle-textes.ts`.
