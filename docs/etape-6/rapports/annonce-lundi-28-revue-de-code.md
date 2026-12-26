<!-- Revue de code, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les deux commits non relus de la version du lundi : la revue de code

**Verdict : aucun constat bloquant pour lundi.** Les deux commits font ce que disent leurs rapports. Trois constats à traiter après, deux remarques.

Relu sur la branche `claude/elenchos-project-clarification-pov5du` (HEAD `ee52ab0d`), qui contient les deux commits. Aucun commit postérieur ne retouche `serveur.ts` ni `taille-fixe.test.ts`. Pour le registre, seuls `b3ad8ec9` (C1 à C3) et la fusion `30b2eab9` suivent. Je n'ai rien écrit dans le dépôt ni commité.

## Ce que j'ai vérifié moi-même

- **Lecture** : les deux diffs, `serveur.ts` de l'aiguillage à la fin (lignes 225 à 651), `declarer`, `conditionDuDecalage`, la passe C21 et `registreDuLot` dans `controles-textes.ts`, l'appel dans `outils/controle-textes.ts`, `appeler` dans `public/client.js`.
- **Tests sans base** : `taille-fixe-sans-base` et `textes-entrees-sans-base`, 51 sur 51.
- **Mesure, serveur monté sans base** (le montage de la relecture du quatrième tour, pointé sur le code actuel) :

| Demande | Statut | Octets | Type |
|---|---|---|---|
| `GET /api/revelation` après la limite | 429 | 162 (56 320 avant) | nu, `application/json`, `no-store` |
| `POST /api/repondre` : refus de route, panne, corps illisible | 409, 500, 400 | 8 192 | taille fixe |
| Autre origine, « ? », fabrication, adresse inconnue | 403, 400, 426, 404 | 157 à 165 | nu |
| `GET /api/revelation` servi | 200 | 56 320 | taille fixe |

- **Non lancés** : la suite avec base (interdit) et les tests du navigateur.

## 1. `0c0fd8cd`, la taille fixe : le 429 part nu

**Le changement fait ce que dit le rapport.**
- Les trois appels de `trop()` partent nus : le client aux trop nombreux jetons inconnus (ligne 413), les seaux de la demande (ligne 421), les seaux de l'accord (ligne 443).
- Le 429 nu ne trahit rien d'un joueur : son corps ne porte que le code d'erreur, la version minimale et l'horloge.
- Le statut 429 était déjà lisible dans le journal.
- Aucun autre chemin d'erreur n'a changé : 401, 409, corps illisible et panne de route gardent la taille de leur route (mesuré).
- Les textes de `DECISIONS-TECHNIQUES.md` 1.18 et les commentaires de `serveur.ts` sont d'accord avec le code.
- `CONTRAT.md` 1.7 ne nomme pas le 429 : rien à y changer.

**Pas de régression pour l'ancien `client.js`.**
- `appeler` (`jeu/public/client.js:172-182`) ne lit aucun en-tête de réponse ni le statut : il lit `reponse.json()`, puis `corps.erreur`.
- Un 429 nu en `application/json` est exactement ce que les clients recevaient avant la taille fixe.
- L'en-tête `Access-Control-Allow-Origin` est posé avant le refus : l'application lit toujours la réponse.

**Constat 1. Une panne de la lecture de session part bourrée, sans qu'aucun seau la compte. À corriger après.**
- Où : `jeu/src/serveur/serveur.ts:414`. La lecture de la session passe avant `passer(regles)` (ligne 421), et `jetonsInconnus.compter` (ligne 415) n'est atteint que si elle répond.
- Scénario : la base des comptes ne répond pas. Chaque `GET /api/revelation` avec `Origin: capacitor://localhost` et un jeton bien formé lève un 500 de 56 320 octets, autant de fois qu'on demande.
- C'est le même défaut de coût que le 429 d'avant, par un autre chemin. Il n'existe que pendant une panne de la base, et ne dit rien d'un joueur : d'où la gravité.
- Je l'ai lu dans le code, pas mesuré : le montage sans base n'a pas de secret de session.
- Correction possible : compter la demande dans les seaux sans session avant la lecture, ou faire partir nue cette panne-là.

**Constat 2. Le plafond du 401 est vrai, mais haut, et aucun test ne le tient. Remarque.**
- Où : `jeu/DECISIONS-TECHNIQUES.md:370` et `LIMITES` (`serveur.ts:71-77`).
- 300 demandes par client font 16 Mio par quart d'heure. 30 000 en tout font environ 1,6 Gio par quart d'heure sur `GET /api/revelation`, soit de l'ordre de 150 Gio par jour au pire.
- Le même flot vide le seau commun des demandes sans session : les nouveaux joueurs reçoivent alors des 429. Ce second point date d'avant le commit.
- Le rapport de l'auteur dit déjà que le plafond n'est pas testé.

**Constat 3. Le test avec base ne couvre qu'un des trois chemins du 429. Remarque.**
- Où : `jeu/tests/socle/taille-fixe.test.ts:419-429`.
- Il éprouve le client aux jetons inconnus. Le 429 d'une session (600 par quart d'heure) et celui de l'accord passent par la même fonction `trop` : le risque est faible.
- Ma mesure couvre un second chemin, le seau sans session : 162 octets.

## 2. `3e467f7b`, le registre : la règle D3 défaite

**Le changement fait ce que dit le rapport, et suit le journal.**
- `controles-textes.ts:1566` : un décalage est accepté à un rang au plus de son rang d'entrée, quelle que soit la distance à sa ligne. C'est la lettre de D-166 point 1, précisé le 26 décembre (`docs/decisions.md:4049`).
- Le second décalage après un retrait et la chaîne jusqu'à la case ne sont pas touchés.
- Le fichier des cas communs ne gagne que deux lignes (72 cas) : aucun cas existant n'est réécrit.
- L'ancien texte du refus ne reste nulle part dans `jeu/src`, `jeu/outils` ni `jeu/tests`.

**Aucun texte accepté ou refusé à tort trouvé.** Les cas que j'ai cherchés :
- **Un saut par-dessus un jour ouvert.** Impossible : les jours s'ouvrent dans l'ordre, et la déclaration est refusée dès que le rang de la ligne ou le nouveau rang est ouvert.
- **Une dérive par déclarations successives.** Impossible : la distance se compte toujours depuis le rang d'entrée, qui ne change pas à un décalage accepté.
- **Un saut de deux rangs qui échappe à la condition sur les écarts.** Non : l'état d'avant place le texte au rang de sa ligne (`controles-textes.ts:1658`), les fenêtres des deux rangs sont lues, et un écart qui passe à deux refuse quel que soit le chemin.
- **Un décalage refusé qui garderait son rang d'entrée.** Non : sa ligne reste à l'ancien rang, le texte est rejugé comme une entrée, et l'inscription lui donne son nouveau rang d'entrée. L'outil échoue de toute façon sur le refus.

**Constat 4. Un maillon de chaîne ne compte que s'il est à un rang de sa ligne. Remarque.**
- Où : `jeu/src/serveur/controles-textes.ts:1545-1546`.
- Depuis ce commit, un décalage ordinaire peut être à deux rangs de sa ligne. Un tel texte, placé dans la chaîne d'un second décalage après retrait, n'est pas compté comme maillon : le second décalage serait refusé.
- Je n'ai pas su construire un lot cohérent où cela arrive : dans une chaîne qui comble une case, chaque texte avance d'un rang. Le sens de l'erreur est le refus, qui renvoie à Game design : sans danger.

**Constat 5. `FORMAT.md`, partie 7, est à mettre d'accord. À corriger après, à vérifier avant lundi si Contenu s'en sert.**
- Le rapport de l'auteur demande d'y retirer la phrase « Un décalage est à un rang de sa ligne… ». Le fichier est sous `jeu/textes/` : je ne l'ai pas ouvert, je ne sais pas si c'est fait.
- Scénario : Contenu lit l'ancienne phrase et ne déclare pas un décalage que l'outil accepterait. Le texte est alors rejugé comme une entrée, ce qui est plus sévère, jamais plus laxiste.

## Décisions antérieures touchées

Aucune. Le code du registre applique D-166 point 1 tel que précisé le 26 décembre. Le 429 nu ne change aucune décision du journal : seulement la 1.18 des décisions techniques, déjà mise à jour dans le commit.

## Limites

- **La suite avec base n'a pas tourné.** L'assertion nouvelle du 401 bourré et celle du 429 nu dans `taille-fixe.test.ts` sont lues, pas rejouées. Ma mesure sans base confirme le 429 nu sur le seau sans session seulement.
- **Le constat 1 est lu, pas mesuré.**
- **Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier**, malgré la consigne de ma fiche : la revue était bornée à quinze minutes. J'ai lu l'entrée D-166 point 1 et ses précisions.
- **Rien ouvert sous `jeu/textes/` ni `docs/essai/`** : l'état de `FORMAT.md` reste à vérifier par quelqu'un qui peut l'ouvrir.
- **Le routeur de Scalingo n'est pas observé.** Le 429 nu est en `application/json`, un type qu'il peut compresser. Son contenu ne dépend d'aucun joueur : sans conséquence pour la vie privée.
- **Je n'ai pas rejoué les 72 cas communs un par un à la main** : je me fie au test qui les rejoue (réussi) et à la lecture des deux nouveaux.
- **Un fichier non suivi est présent dans le dépôt**, `docs/etape-6/rapports/annonce-lundi-28-juridique.md` : il n'est pas de moi.
- **Mon fichier de travail** : `(scratchpad) backend-revue-lundi-refus.ts`, le montage sans base de la relecture précédente, pointé sur `jeu`.
