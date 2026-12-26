<!-- Avis de Contenu, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : la recherche des jours 31 et suivants, reprise du 26 décembre

## En bref
Je n'ai écrit aucune fiche. Le jour 31 reste vide.

Le principal acquis est un fait de règle que les passes précédentes n'avaient pas vu. Avec nos outils, le jour 31 ne peut recevoir qu'une seule forme de texte, et le jour 32 aussi. Les pistes suivies jusqu'ici n'ont pas cette forme. Une question est donc à trancher avant d'aller plus loin (voir « Décision à prendre »).

## Candidats examinés
J'ai examiné 6 candidats, plus le balayage d'un dossier :
- **Un fermé** : ce qu'il prévoyait a été défait avant la loi (D-073 point 7).
- **Un établi en partie** : la mesure principale est restée dans la loi, mais deux points ne sont pas établis :
  - le sort d'une partie secondaire de la mesure ;
  - la tension qu'un lecteur y verrait.
  Ses quatre raisons passent l'outil d'ajout et le contrôle du serveur, dans un essai sur une copie. Il ne passe pas le contrôle de notre outil de construction au jour 31, ni au jour 32. Je ne l'ai pas écrit. Il reste une piste pour le jour 33 ou après.
- **Un toujours bloqué** : les sources de l'Assemblée se contredisent sur son sort final. Il bloquerait de toute façon au jour 31, pour la même raison de forme.
- **Trois écartés** : un pour sa tension incertaine, deux pour une forme interdite au jour 31.

## Fiches écrites
Aucune, pour aucun jour.

## Décision à prendre
Notre outil de construction (`construire.py`) applique une règle de forme plus stricte que le serveur : il compte aussi la phrase fixe des amendements de suppression.
- Dans les jours 4 à 30, cette phrase revient 13 fois. Le texte a été adopté 4 fois et rejeté 9 fois.
- Au jour 31, tout texte sans cette phrase fait tomber la fenêtre des jours 4 à 31 à 4 adoptés sur 13. C'est sous le tiers exigé, donc bloquant.
- Il en va de même au jour 32. Le jour 33 redevient libre.
- Conséquence : les jours 31 et 32 doivent chacun être une suppression d'article adoptée, qui porte la phrase fixe.
- Le serveur ne compte pas cette phrase : avec lui seul, l'essai passe.

La question : faut-il garder la phrase fixe comme forme dans nos outils, ou s'en tenir au serveur ? Je recommande de la garder (D-041) : un joueur qui la remarque devinerait « rejeté » près de 7 fois sur 10. Le prix est qu'il faut trouver deux suppressions adoptées, pour les jours 31 et 32. C'est à l'orchestrateur et à l'équipe de trancher, pas à Contenu.

## Vérifications à lancer
Aucune pour l'instant : il n'y a ni fiche ni vague 18. Le dossier `verifications/vague-18/` n'existe pas. Quand une fiche sera écrite, il faudra lancer, sur le modèle de relecture fixé par D-071 :
- la fidélité de `jeu/textes/a-ne-pas-ouvrir/source/en-attente/T46-<scrutin>.json` ;
- l'annotation à l'aveugle et le recoupement, sur les paquets de `jeu/textes/a-ne-pas-ouvrir/verifications/vague-18/`.

## Pistes fermées
- Le candidat fermé ci-dessus : la piste n'attendait plus la décision du Conseil constitutionnel, elle est close.
- Les formes autres que la suppression adoptée à phrase fixe, aux jours 31 et 32, tant que nos outils comptent cette phrase. Cela concerne les cribles des passes précédentes faits avec les seules formes du serveur.

## Ce qui reste, dans l'ordre
1. La réponse de l'équipe sur la phrase fixe.
2. Si la phrase reste une forme : trier la liste des suppressions d'un article entier adoptées depuis juillet 2024 (103 votes), pour les cases que les priorités permettent. Il faut deux textes, pour les jours 31 et 32. Cette famille n'a été triée que pour une seule tension.
3. Si l'équipe s'en tient au serveur : le candidat établi en partie devient possible au jour 31, une fois ses deux points non établis levés.

## Fichiers
- Mis à jour : `jeu/textes/a-ne-pas-ouvrir/ETAT.md`, nouvelle entrée « 26 décembre 2026 (suite 4) — trentième agent Contenu ».
- Commit `e9270362` : ce seul fichier, ajouté avec `git add`. Il n'est pas poussé.
- Deux changements que je n'ai pas faits restent hors du commit : `docs/decisions.md` (modifié) et `docs/etape-6/questions/avocat-consultation.txt` (nouveau).
- Fichiers de travail, dans le scratchpad :
  - liste des 103 suppressions adoptées : `(scratchpad) contenu-30/suppr-adoptees.txt` ;
  - essai sur copie : `(scratchpad) contenu-30/essai/` ;
  - projet de fiche du candidat établi en partie : `(scratchpad) contenu-30/fiche-T46-entree.json`.

## Limites
- Le temps donné est épuisé. La liste des 103 suppressions adoptées n'est pas triée.
- Pour le candidat établi en partie, je n'ai pas lu la décision du Conseil constitutionnel ni la loi promulguée : leurs sites sont refusés par le réseau. Ce qui est établi vient d'un rapport de l'Assemblée qui les cite, pas des textes eux-mêmes.
- Le constat sur la phrase fixe repose sur `construire.py`, qui est plus strict que le serveur. Si l'équipe aligne nos outils sur le serveur, ce constat tombe.
- Mes scripts du scratchpad n'ont pas été relus par un autre agent.
