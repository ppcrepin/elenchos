# Les vrais textes des captures : le rapport de Contenu

*Recopié par l'orchestrateur, d'après le rapport de Contenu du 26 décembre 2026. Une phrase sur les textes pas encore révélés est réduite à son résultat.*

*État au 26 décembre, 0h30. Depuis, Juridique et la Direction artistique ont répondu : le même texte sert aux trois places (et non plus aux deux), et le champ `origine` est réécrit (`captures-vrai-texte-juridique.md`, `captures-un-seul-texte-da.md`).*

**En bref.** Dans la fenêtre demandée (jours 1 à 4), aucun couple de textes ne suit les sept règles de Juridique. Le fichier est écrit et passe l'outil. Mais il ne porte qu'un texte, celui du jour 2 (T12), aux deux places. Il attend deux avis avant de servir et ne part pas chez Apple en l'état.

## 1. Le calendrier, lu dans le code : une correction au brief

Le premier jour est le 22 décembre (`PREMIER_JOUR=2026-12-22`, `rapports/allumer-le-serveur-verification.md`). Le texte de rang k s'ouvre à 18h le k-ième jour. Il se ferme le lendemain à 18h et **se révèle le surlendemain à 18h** (`jeu/src/serveur/textes.ts`, lignes 13 à 17).

| Jour | Code | Ouvert le | Révélé le |
|---|---|---|---|
| 1 | T35 | mardi 22, 18h | jeudi 24, 18h |
| 2 | T12 | mercredi 23 | vendredi 25, 18h |
| 3 | T06 | jeudi 24 | samedi 26, 18h |
| 4 | T07 | vendredi 25 | dimanche 27, 18h |
| 5 | T25 | samedi 26 | lundi 28, 18h |

- Le brief dit que le texte du 26 sera révélé le samedi 26 à 18h. C'est faux. Le samedi à 18h, c'est le texte du 24 (jour 3) qui se révèle, puis celui du 25 le dimanche. Celui du 26 se révèle le lundi 28 à 18h, après les captures du lundi matin.
- À l'heure de ce rapport (samedi 26, 0h30), seuls les jours 1 et 2 sont révélés.
- Conséquence : un fichier rangé hors du dossier caché ne doit pas porter le jour 3 avant samedi 18h, ni le jour 4 avant dimanche 18h. Le mien ne porte que le jour 2.

## 2. Les textes, règle par règle

- **Jour 1 (T35)** : écarté par la règle 4. Son sujet est l'un des thèmes que la règle cite en exemple.
- **Jour 2 (T12)** : passe les règles 1, 2, 3, 6 et 7.
  - Règle 4 : passe, avec une réserve. Le sujet n'est aucun des thèmes cités. Il touche un service public souvent débattu, mais pas sur ce point précis, qui ne coupe pas une famille en deux camps.
  - Règle 5 (santé ou soins) : **à juger par Juridique**. Prise à la lettre, la règle l'écarte : le texte et une de ses raisons parlent de soins. Son but est de ne pas mettre en avant un contenu médical, et ce but le laisserait peut-être passer : le texte ne donne aucune information médicale.
- **Jour 3 (T06)** : écarté par la règle 4, qui le cite en exemple. Une de ses raisons laisse aussi un doute sur les règles 3 et 5.
- **Jour 4 (T07)** : écarté par la règle 4, dont il est un des exemples nommés. Un doute aussi sur la règle 3.
- **Textes d'entrée (T01 à T03)** : écartés par la règle 1.
- **Au-delà de la fenêtre** (premier crible seulement, sans vérification) : aucun des jours 5 à 9 ne passe les règles. Le premier texte qui reste est le jour 10, révélé le samedi 2 janvier à 18h ; le suivant, le jour 11, révélé le 3 janvier, avec un doute. Attendre ne donne donc aucun couple avant le 3 janvier.

## 3. Le jour pris, et ce que porte le fichier

`docs/etape-6/sortie/captures-textes.json`

- **Jour pris : le jour 2 (T12), seul**, en `duJour` (capture 1) comme en `hier` (captures 2 et 3), et pour le titre de la surprise de la semaine. C'est le seul texte révélé de la fenêtre qui ne soit pas écarté sans appel.
- **Les mots sont mot pour mot ceux du jeu.** Ils sont pris dans le lot en ligne, sur la branche `mise-en-ligne`, identique au dépôt pour ces textes. Ils passent par la fonction de typographie du serveur (apostrophe courbe, espace insécable avant « : ») et suivent l'ordre d'affichage du serveur. Les deux points ont été vérifiés avec les fonctions du serveur lui-même : identique.
- **Les cartes se tiennent :**
  - La réponse du joueur : Favorable, avec la raison de rang 3, qui est « pour ».
  - La carte 1, visible aux captures 2 et 3 : Favorable, avec le rang 3, « pour ».
  - La carte 2 : Défavorable, avec le rang 4, « contre ».
  - La carte 3 : Très défavorable. Sa raison cachée, celle que l'outil prend (le second rang restant), est le rang 2, « contre ».
  - La raison la plus liée à la règle 5 (rang 1) n'est sur aucune carte. Elle ne paraît que dans la liste des quatre raisons.
  - Le pari de Camille sur le « pourquoi » de la carte 3 tombe, par le calcul de l'outil, sur une raison « pour ». Il n'est jamais montré, et c'est un pari perdu.
- **Le champ `origine` le dit** : « EN ATTENTE, ne part pas chez Apple ». Il attend l'avis de Juridique sur la règle 5, et l'accord d'UX et de la Direction artistique pour montrer le même texte aux deux places. Ce champ est recopié dans le fichier d'origine des écrans bruts. Il est à réécrire une fois les deux avis rendus.

## 4. La vérification par l'outil

Elle est faite depuis `(copie des captures)/jeu`, sans navigateur, et rien n'est écrit dans `(copie des captures)`.

- Les exports, dans la version de travail : `ORIGINE, TEXTES_INVENTES, defautsDesTextes, ditInventes, lireLesTextes, texteDOrigine`. Front-end modifie l'outil en ce moment, sans commit.
- `defautsDesTextes` ne trouve **aucun défaut**. `lireLesTextes` lit le fichier avec `inventes = false`. Le refus d'un fichier rangé sous `jeu/textes/` est confirmé.
- Le résultat est le même avec la version commitée de l'outil (`b09cb4c`), copiée dans mon dossier de travail.
- Rien n'est commité.

## 5. Ce qui reste à trancher (pour l'orchestrateur)

1. **Demander à Juridique de juger T12 sur la règle 5, et à UX et à la Direction artistique s'ils acceptent le même texte aux deux places (recommandé).** C'est la seule voie qui ne lâche aucune règle et garde les captures du lundi. Si les deux disent oui, le fichier sert tel quel, une fois son `origine` réécrite.
2. **Sortir les captures 1 à 3 de la version 1.0, et les ajouter avec la version suivante**, quand deux textes passeront, pas avant le 3 janvier. Ce choix n'est pas de mon ressort, et je n'ai pas vérifié ce qu'Apple accepte.
3. **Lâcher la règle 4 pour un des jours 1, 3 ou 4** : déconseillé. Ce sont précisément les sujets que la règle veut tenir hors de la vitrine pendant la campagne.
4. **Repousser l'envoi au début de janvier** : coûte environ une semaine.

## Décisions antérieures touchées

- Aucune entrée du journal.
- La fiche (`fiche-app-store-textes.md`, partie 2) prévoit par défaut le jour 1 pour les captures 2 et 3, et le jour 2 pour la capture 1. Ce n'est pas tenu. C'est une proposition, à accepter ou non.
- Aucune règle de 2.1 n'est lâchée. D-070 point 2 est tenu : le fichier ne contient qu'un texte déjà révélé, hors de `jeu/textes/`.

## Limites et doutes

- Le calendrier vient du code et de la date écrite dans les guides. Je ne l'ai pas lu chez l'hébergeur.
- Mes lectures des règles 4 et 5 ne sont pas celles de Juridique.
- Le crible au-delà du jour 4 est une première passe, pas une vérification.
- L'outil change en ce moment : à relancer sur sa version finale avant les captures.
- Le même texte aux deux places montre un état que le jeu ne produit jamais. Je ne sais pas s'il reste « exact » au sens de la règle d'Apple : c'est à Juridique de le dire.
- La règle 7 (des proches inventés) dépend des données de l'outil. Je ne les ai pas comparées à de vrais prénoms.
- Ce livrable n'a été relu ni par Cohérence ni par le Vérificateur.
- J'ai écrit un fichier et lancé des commandes au-delà des outils de mon rôle, parce que le brief le demandait.
