<!-- Avis de Contenu ; deux comptes et un mot retirés par l'orchestrateur avant le dépôt public (D-070), version complète gardée hors du dépôt, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Le mot « Assemblée » dans le lot : l'avis de Contenu

J'ai relu le lot en ligne, `jeu/textes/a-ne-pas-ouvrir/lot-test.json`, sans rien modifier. Il contient 34 textes : 3 d'entrée et 31 du jour, et aucun texte de réserve. J'ai cherché chaque mot dans les trois parties que le joueur lit avant 18h : le titre, les trois lignes et les quatre raisons (soit 34 titres, 102 lignes et 136 raisons). Je donne des comptes, jamais un sujet, un titre, un nom ni un jour.

## 1. Ce que le joueur lit avant 18h

| Mot | Titre | Trois lignes | Raisons | Textes concernés |
|---|---|---|---|---|
| « Assemblée » | 0 | 0 | 1 raison | 1 |
| « député(e)s » | 0 | 0 | 1 raison | 1 |
| « proposition de loi » | 0 | 0 | 0 | 0 |
| « projet de loi » | 0 | 0 | 0 | 0 |
| « amendement » | 0 | *(compte retenu par l'orchestrateur : il dirait la forme de textes non révélés)* | 0 | — |
| « loi(s) » | 0 | 3 lignes, dans 2 textes | 7 raisons, dans 7 textes (8 occurrences) | 8 |

- **En tout** *(total retenu par l'orchestrateur, pour la même raison)*. Parmi les 3 textes d'entrée, un seul en montre un : « loi », dans une raison. Aucun texte d'entrée ne dit « Assemblée », « député » ou « amendement ».
- **Seuls 2 textes nomment l'institution** (« Assemblée » ou « députés »), chacun une fois, et dans une raison. Dans les deux cas, c'est un député qui énonce un fait. Selon la règle d'UX, c'est un « fait », pas un « cadre » : ces mots restent vrais même quand d'autres sources arriveront.
- **« loi » désigne une loi**, celle en vigueur ou celle qu'on vote, jamais la source. « amendement » dit la nature du texte. Les deux restent exacts avec « proposition ».
- **Autres mots** : « Sénat », « sénateur », « Parlement » et « parlementaire » n'apparaissent dans aucun titre, aucune ligne ni aucune raison.
- **Hors du lot**, l'étiquette « Un vrai texte de l'Assemblée nationale · auteur masqué » s'affiche au-dessus de chaque texte. Elle vient de l'interface (n° 2 de l'inventaire d'UX) et n'entre pas dans ces comptes.

## 1 bis. Ce que le joueur lit après 18h

Je ne donne volontairement aucun total pour l'après-18h. Ces mots viennent de champs masqués jusqu'à 18h (l'auteur, l'objet du vote, l'issue). Leurs totaux diraient, par exemple, combien de textes viennent du Gouvernement, ou laisseraient deviner un nombre d'adoptions. Voici seulement ce qui découle des règles, déjà publiques dans le code :

- **« député(e) » s'affiche pour chaque texte** dès que le joueur a choisi une raison : toutes les raisons viennent de députés (« était l'argument de X, député(e), … »). Il s'affiche aussi dans « Proposé par … » pour chaque texte déposé par un député.
- **« amendement »** s'affiche dans la ligne du vote pour chaque texte dont l'objet est un amendement.
- **« Assemblée »** ne vient, à 18h, que de deux phrases fixes du jeu : le bouton du scrutin (n° 7 d'UX) et une phrase d'un cas rare (n° 14 d'UX). Je ne dis pas si ce cas rare figure dans le lot : ce serait dire une issue.
- **« proposition de loi » et « projet de loi »** ne s'affichent nulle part, ni avant ni après 18h. Le jeu dit « Texte adopté » et « Proposé par … ».
- **Les extraits des débats** contiennent ces mots. D'après ma recherche, les écrans n'affichent pas leur texte, seulement l'intitulé « Sources : extraits des débats ». C'est une hypothèse (voir Limites).

## 2. « Proposition » est-il exact au sens courant ?

Pour chaque sorte, je ne dis pas si elle figure dans le lot, ni combien de fois : la sorte n'apparaît qu'à 18h.

- **Proposition de loi (d'un député)** : exact. C'est aussi le terme juridique.
- **Projet de loi du Gouvernement** : exact au sens courant. La Constitution partage l'initiative des lois entre le Premier ministre et les parlementaires (art. 39), et le jeu dit déjà « Proposé par le Gouvernement. ». Un juriste ne peut objecter qu'à « proposition de loi », terme réservé à l'initiative parlementaire. Règle d'écriture : « une proposition » ou « une proposition politique », jamais « une proposition de loi » comme mot général. Si un mot précis est nécessaire, c'est « projet de loi ».
- **Amendement** : exact. On « propose » un amendement dans l'usage courant comme dans l'usage parlementaire. Cela vaut aussi pour un amendement de suppression ou un amendement du Gouvernement.
- **Article** : exact, mais un peu large. L'article est une partie d'un texte plus long, et la ligne du vote le dit déjà à 18h. Si un mot plus juste est nécessaire un jour : « mesure ».
- **Motion (de rejet)** : exact, à une condition. Le joueur lit le résumé du texte, et le vote porte sur la motion. « La proposition » désigne alors le texte, pas la motion, et l'auteur révélé est celui du texte. Il faut seulement que l'étiquette ne nomme jamais la motion comme « la proposition ».
- **Résolution** (absente de votre liste, mais prévue par le format) : exact. « Proposition de résolution » est son nom officiel.

**Aucune sorte ne pose de vrai problème au sens courant.** La seule objection possible vient d'un juriste, et elle ne porte que sur « proposition de loi » appliqué à un texte du Gouvernement. Les mots proposés par UX (« une vraie proposition politique », « une vraie proposition · auteur masqué ») l'évitent. Je recommande de garder « proposition » : c'est le mot courant et le mot du porteur.

## 3. Le contrôle bloque-t-il « Assemblée » ?

Non, ni l'un ni l'autre. Je l'ai lu dans le code, sans le lancer.

- **`construire.py`** ne bloque aucun mot de cette famille :
  - son contrôle C2 ne refuse que des marques de travail (« A_ECRIRE », « TODO », crochets) et des caractères invisibles ;
  - son contrôle C17 (mots de valeur, sur les raisons, à confirmer sans bloquer) ne relève pas « nationale », car son motif ne prend que « national » et son pluriel ;
  - son contrôle C18 (pays et nationalités, dans le titre et les lignes) ne concerne pas « Assemblée ».
- **`npm run -s controle`** lance `outils/controle.ts`, qui appelle `controle-textes.ts` puis `src/serveur/controles-textes.ts`. Le contrôle C17 du serveur laisse passer « Assemblée nationale » exprès : c'est un nom propre permis (`NOMS_PROPRES_PERMIS`, ajout de Back-end). « Assemblée » seul, « député » et « loi » ne sont regardés par aucun contrôle. Les autres vérifications de `controle.ts` (secrets, adresses e-mail, noms de modèles) ne touchent pas ces mots.
- **Un cas limite** : l'exception du serveur respecte la casse. Une raison qui écrirait « assemblée nationale » en minuscules, ou « Assemblée Nationale » avec un N majuscule, déclencherait C17 « à confirmer ». Au serveur, cela bloque tant que Contenu ne l'a pas confirmé dans `confirmations.json`. Aucun texte du lot n'est dans ce cas.
- **Conséquence** : rien n'empêche une future fiche d'écrire « l'Assemblée » dans son titre ou ses lignes. Si l'on veut des résumés qui ne nomment pas la source avant 18h, cela passera d'abord par la grille de rédaction, plus tard peut-être par un contrôle « à confirmer ». Rien à faire aujourd'hui.
- **Ce que les outils lient vraiment à l'Assemblée**, ce sont les sources, pas les mots. C7 exige que le lien du scrutin et l'adresse de chaque raison soient sur assemblee-nationale.fr. C27 refuse un vote d'avant l'Assemblée actuelle. C15 range les groupes par chambre. Un texte venu d'une autre source serait bloqué par C7 dans les deux outils. C'est le vrai chantier du jour où les sources s'élargiront, pas celui de la version 1.0.

## Décisions antérieures touchées

Aucune. Rien n'est à changer dans le lot. Remarque : une phrase figée des fiches contient « amendement ». La reformuler toucherait les registres des contrôles. D-155 (registre `phrase-fixe.json`) et D-162 (formes de C21) la tiennent pour une chaîne figée. Elle reste exacte avec « proposition » : il n'y a aucune raison d'y toucher.

## Limites

- **J'ai compté par recherche de motif sur le lot construit**, sans relire chaque fiche. Formes cherchées : Assemblée ou assemblée, député(e)(s), proposition de loi, projet de loi, amendement(s), loi(s) en mot entier, plus Sénat, sénateur, Parlement et parlementaire. Les mots voisins (« élus », « hémicycle », « législateur ») n'ont pas été cherchés.
- **Je n'ai lancé aucun outil** : mes outils n'exécutent pas de commande. La réponse 3 vient de la lecture du code. Pour la confirmer, Back-end peut passer une fiche d'essai contenant « Assemblée » et « assemblée nationale » dans les deux contrôles.
- **Les totaux de l'après-18h sont retenus exprès**, pour ne rien dire d'un auteur ou d'une issue non révélés. L'orchestrateur peut les demander à part s'il en a besoin, hors de tout message lu par le porteur.
- **L'affichage des extraits** : ma recherche n'a trouvé dans les écrans que l'intitulé « Sources : extraits des débats ». Si la fiche affiche le texte des extraits, ces mots y figurent souvent. C'est à vérifier par Front-end.
- **Le journal n'a pas été lu en entier** (lecture de 8 minutes), seulement D-070, D-071 et les passages cités par UX. Une entrée non lue pourrait porter sur ces mots.
- **Pour les questions de campagne**, je ne sais pas ce qu'elles contiennent (hypothèse) : je ne peux pas dire si « proposition » sera exact pour elles. S'il s'agit de mesures de programme, il l'est.
- **À tester avec de vraies personnes** :
  - « Un texte du Gouvernement présenté comme une proposition : est-ce que ça te surprend ? »
  - « Devant un amendement qui supprime un article, que veut dire « être pour la proposition » ? »
  - « Quand le vote portait sur une motion, la proposition, c'était quoi d'après toi ? »
