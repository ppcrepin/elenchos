<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 1 : les tempéraments — construit

**Migration : non.** Je ne touche ni `temperament_jeu` ni aucune autre règle, et aucune règle ne porte le nom de celle du lot 7. Aucun test ne suppose qu'un compte sans cercle ne voit rien de ses tempéraments. Je ne sers aucune route.

## Ce qui est fait

J'ai créé deux fichiers neufs. Je n'ai touché aucun fichier de route ni aucun fichier partagé.

**`jeu/src/serveur/temperaments.ts`.** Son en-tête donne les signatures exactes, ce qu'elles garantissent et les lectures retenues.

- **`figerLesTemperaments(c, cercle, dimanche, cle: Buffer): Promise<void>`**
  - Écart avec le brief : il y a un quatrième paramètre, `cle`. Les positions sont chiffrées, rien ne se compte sans la clé des réponses (`config.cleReponses`).
  - Le lot 3 doit passer cette clé à `titresDuCercle` et à `figerLesTitresEnAttente`, puis dans `principal.ts`. Aucun des trois ne l'a aujourd'hui.
  - Refus, sans rien écrire : un jour qui n'est pas un dimanche ; une heure avant le dimanche 18h ; un joueur déclaré qui n'est pas membre du cercle.
  - Écriture : un tempérament obtenu entre avec `depuis` = ce dimanche. Un tempérament gardé ne change pas, `depuis` compris. Un tempérament perdu est effacé.
  - Rejouer ne change rien. Deux figeages en même temps ne se gênent pas.
  - Le Mesuré et Le Tranché sortent identiques quel que soit le cercle qui calcule.
  - La fonction a besoin d'un membre déclaré et d'une transaction qui écrit. Le figeage des titres réunit déjà ces deux conditions, à la première lecture de la révélation comme au planificateur.
- **`temperamentsDuCercle(c, cercle)`** (pour le lot 4) : une liste par membre actuel, dans l'ordre d'arrivée. Elle contient L'Original et Le Pont de ce cercle, puis Le Mesuré et Le Tranché de la personne, dans cet ordre.
- **`temperamentsDeLaPersonne(c, joueur)`** (pour le lot 6) : la même requête que `sesTemperaments` dans `routes/moi.ts`.
  - Elle refuse tout joueur autre que le joueur déclaré.
  - Elle ne passe pas par les cercles. Avec la nouvelle règle de lecture du lot 7, un compte sans cercle verra son Mesuré et son Tranché sans changement de code.

**`jeu/tests/socle/temperaments.test.ts`** : 26 cas, joués dans les deux modes de la base, soit 52 tests. La base est inventée et couvre 60 jours (22 octobre au 20 décembre 2026).

- **Fenêtre et volume.** La fenêtre de 56 jours, avec une réponse en retard. Le cas est réglé pile à 1/3 : un seul texte de trop ou de moins change le résultat. 20 réponses suffisent, 19 non.
- **Ancienneté.** Une première réponse vieille de 56 jours compte, de 55 non. Dans le cercle, une arrivée à 17h59 le jour − 56 compte, à 18h30 non.
- **Seuils par taille.** À 3, à 4 avec un membre muet, à 5 et à 6. Le Pont avec 6 textes partagés au moins.
- **Marge des 4/5.** Gardé pile à la marge, perdu dessous, jamais obtenu sans l'avoir tenu, pour L'Original comme pour Le Tranché.
- **Qui compte.** Les membres présents à la fermeture d'un texte. Un membre arrivé le lundi n'entre pas dans la taille, pour un figeage fait le lundi à midi.
- **Deux cercles qui partagent un joueur.** Mêmes résultats d'un cercle à l'autre, rien d'effacé chez l'autre, un nouveau calcul ne change rien, aucune fuite d'un cercle à l'autre.
- **Refus, transaction en lecture seule, et les deux lectures.**

La base vérifiée en test, dans les deux modes : au nom d'un membre, elle laisse lire et écrire tout ce qu'il faut. Aucune fonction de cloisonnement n'a donc été ajoutée.

## Commit

`5e4061b` — « Lot 1 : les tempéraments du dimanche (règle 13), calcul et lecture ». Il contient seulement les deux fichiers. Le lien `jeu/node_modules` reste hors commit. Rien n'est poussé.

## Vérifications

| Vérification | Résultat | Sortie |
|---|---|---|
| `tsc -p tsconfig.json` | 0 erreur | `lot1-tsc.txt` |
| `tsc -p tsconfig.interface.json` | 0 erreur | `lot1-tsc-interface.txt` |
| `npm run -s controle` (avant et après le commit) | OK | `lot1-controle.txt`, `lot1-controle-apres-commit.txt` |
| `npm run -s build` | 179 sur 179 | `lot1-build.txt` |
| Test du lot (PostgreSQL 16 jetable, port 55101) | 52 sur 52 | `lot1-socle.txt` |
| Tests voisins : moi, cloisonnement, revelation | 66 sur 66 | `lot1-socle-voisins.txt` |

La base jetable est arrêtée et son dossier `/tmp/pg-lot1` supprimé. Toutes les sorties sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/`.

## Contre-épreuves

Les 20 mutations échouent toutes, comme attendu. Une fois le module rétabli, 52 sur 52 passent. Le script est `…/scratchpad/lot1-contre-epreuves.py`, le résultat `…/scratchpad/lot1-contre-epreuves.txt`.

- **Fenêtre** : décalée d'un jour, élargie au jour − 57, réduite à 55 jours, ou étendue au texte du dimanche.
- **Réponses** : réponses d'entrée comptées, ou réponses en retard écartées.
- **Membres** : sans le critère « membre à la fermeture » ; un arrivant d'après 18h compté dans la taille ; taille sans les membres muets.
- **Ancienneté** : la personne datée par son arrivée, ou le cercle daté par la première réponse.
- **Marge et écriture** : sans la marge ; tempérament gardé réécrit ; tempérament perdu non effacé.
- **Refus** : chacun des trois refus retiré.
- **Lectures** : fuite d'un cercle à l'autre ; ordre de Moi ; lecture des tempéraments d'un proche.

Une première version du test ne détectait pas le texte du dimanche compté. Je l'ai corrigée en plaçant le cas pile au seuil.

## Lignes à fusionner dans les fichiers partagés

Aucune.

## Ajouts proposés au contrat (`CONTRAT.md`, partie 3)

« Les tempéraments (règle 13) sont figés avec les titres du dimanche, dans la même transaction, par `figerLesTemperaments`. Ils lisent les textes du jour de dimanche − 56 à dimanche − 1, tous déjà révélés, et les membres arrivés avant le dimanche 18h. La table `temperament` garde ce qui est tenu ; un tempérament perdu en sort. »

## `A_ECRIRE`

Aucun : le lot n'a pas de mots à l'écran.

## Lectures à faire confirmer par Game design

Ce sont les lectures A à F de l'en-tête. Les prudentes sont les points 2 et 3.

1. Les membres comptés sont les membres actuels arrivés avant le dimanche 18h. La taille compte les membres en pause, comme le dit la règle 1.
2. **Prudente.** Sur un texte, seuls comptent les membres qui l'étaient à sa fermeture. C'est le même critère que pour l'avis du cercle (D-065 point 4) et le principe « entre les mêmes personnes » du contrat. Le moteur dit seulement « membres actuels ».
3. **Prudente.** Pour Le Mesuré et Le Tranché, la « première réponse » est celle au premier texte du jour, pas l'entrée.
   - Raison : une réponse d'entrée n'a pas de date en base, et les autres cercles d'un joueur ne se lisent pas. Sinon, deux cercles écriraient des résultats différents pour la même personne.
   - Effet : l'accès peut seulement venir plus tard, jamais plus tôt.
4. Le sommeil, la pause et la règle 20 (texte corrigé) ne jouent pas. Je propose au lot 3 d'appeler le figeage chaque dimanche, même pour un cercle qui a dormi.

## Limites

- Une personne qui a quitté tous ses cercles garde son Mesuré et son Tranché tels quels : plus aucun figeage ne les recalcule. C'est le comportement que demande le lot 7.
- Si une réponse ne s'ouvre pas, le figeage lève une erreur, et donc aussi celui des titres. La révélation fait déjà de même.
- Les totaux de mi-bêta ne sont pas écrits : ils restent éteints. Allumés un jour, ils ne pourraient pas s'écrire depuis un figeage fait au nom d'un autre membre.
- Je n'ai pas testé de vraie concurrence. Elle est couverte par construction : insertion sans doublon et résultats identiques d'un cercle à l'autre.

## Décisions touchées

Aucune n'est modifiée. Le lot applique la règle 13 et D-052, par analogie le point 4 de D-065, P-27 a, ainsi que le point 1.4 et la partie 8 (lecture 1) du contrat.
