<!-- Troisième revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le registre sans premier jour : la troisième revue de code

**Verdict : prêt à fusionner après la relecture d'Apple ; R1 et R2 sont fermés, aucun bloquant ; il reste un cas où l'échéance tombe un jour trop tard, à corriger avant le lot du jour 33, et une parenthèse de D-185 qui dit faux sur C26.**

Revue de `6fbe7dd1` (diff seul), lue en lecture seule. Je n'ai rien lancé : les chiffres des contrôles sont ceux que vous rapportez.

## 1. R1, R2 et les deux mineurs

- **R1 : fermé.** Sans premier jour, C27 se juge avec les deux dates et garde la réunion des constats (`src/serveur/controles-textes.ts`, lignes 1265 à 1290).
  - Le texte du rang 30 demande bien deux confirmations, sous deux clés.
  - Le plafond se compte avec la date qui relève le plus de textes.
  - Le chemin du serveur ne change pas : avec un seul premier jour, le code rend les mêmes constats qu'avant.
- **R2 : fermé pour le jour 32, avec une réserve (constat 1).** L'échéance ne dépend plus de l'heure de l'inscription. Pour le jour 32, elle dit « avant le jeudi 21 janvier 2027 à 17h30 », à 10h la veille comme à 17h29 le jour même.
- **Mineur 1 : fermé.** Un texte sans ligne dont le jour est ouvert avec la date la plus tard fait échouer l'outil, qui demande de le déclarer sauté. Je n'ai pas trouvé de faux refus : dans le fonctionnement normal, tout texte servi a sa ligne.
- **Mineur 2 : fermé, et mieux que demandé.** Le test avec base joue les deux cas avec un erratum : la correction que le rejugement bloque, et celle qu'il laisse passer, réinscrite puis importée.

## 2. Les deux écarts de Back-end

- **Le rang choisi : il a raison, ma consigne était mal écrite.**
  - « Le plus petit rang dont le jour n'est pas ouvert avec la date la plus tard » désigne toujours un rang déjà ouvert avec la plus tôt.
  - « Le dernier rang du lot », que je proposais aussi, tomberait trop tard dès que deux textes entrent ensemble.
  - Son choix est le bon : le plus petit rang où un texte entre ou change par rapport au registre lu.
- **« Attendre, puis déclarer sauté » : juste.**
  - Déclarer sauté plus tôt est refusé par l'outil, et le serveur pourrait refuser aussi (« sauté avant son jour »).
  - Mettre en ligne sans déclarer, entre les deux ouvertures, fait refuser tout le lot si le serveur est réglé au 21.
  - Attendre est la seule voie sûre avec les deux dates.
  - Son prix est à dire clairement : une échéance manquée, c'est un soir sans texte, à coup sûr.

## 3. Constats restants

### À corriger 1 — Deux inscriptions avant une seule mise en ligne : l'échéance tombe un jour trop tard

- **Où :** `outils/controle-textes.ts`, lignes 297 à 313 (les textes « nouveaux » se comptent par rapport au registre sur disque, pas par rapport à ce qui est en ligne).
- **Scénario :**
  - Le 15 janvier, le jour 32 est inscrit, pas encore mis en ligne.
  - Le 16, le jour 33 est inscrit. Le registre sur disque porte déjà le rang 32 : seul le rang 33 est nouveau.
  - L'outil écrit : « au rang 33 : à mettre en ligne avant le vendredi 22 janvier à 17h30 ».
  - La vraie échéance est celle du rang 32 : le jeudi 21 à 17h30.
  - Une mise en ligne le 21 à 19h suit la ligne à la lettre. Le jour 32 s'est ouvert vide si le serveur est au 21 : import refusé sans bruit.
- **C'est le seul cas que j'ai trouvé où l'échéance tombe plus tard que nécessaire.** Il ne touche pas le plan actuel (le registre seul, puis le jour 32 seul).
- **Correction proposée, petite :**
  - Dans le code : la ligne « Échéance » d'une inscription ajoute une phrase fixe, « si une inscription précédente n'est pas encore en ligne, l'échéance est celle de son rang ».
  - Dans D-185 point 3 et `FORMAT.md` : une seule inscription de textes nouveaux par mise en ligne ; sinon l'échéance est celle du plus petit rang pas encore en ligne.
  - L'outil ne peut pas faire mieux seul : il ne sait pas ce qui est en ligne.

### À corriger 2 — D-185 point 3 décrit C26 autrement que le code

- **Où :** `docs/decisions.md`, D-185 point 3 : « C26 (un vote antérieur au jour où le texte s'ouvre, D-181 point 3) ».
- **Le code fait autre chose :** C26 refuse tout vote daté du premier jour du jeu ou après, quel que soit le rang du texte (`controles-textes.ts`, ligne 1270 ; avec les bornes : le 21 décembre 2026).
- **« Antérieur au jour où le texte s'ouvre » est la voie 2 de D-181 point 3**, qui revient au porteur et n'est pas construite. Telle qu'écrite, D-185 la donne pour acquise.
- **Conséquence concrète :** un lecteur de D-185 croit qu'un vote de janvier peut servir un jour de février. L'outil et le serveur le refusent.
- **Correction proposée :** « C26 (un vote antérieur au premier jour du jeu ; la lecture "au jour où le texte s'ouvre" est la voie 2 de D-181 point 3, non décidée et non construite) ».

### Mineurs

- **Après l'inscription, la ligne « Échéance » du simple contrôle est très prudente.** Elle donne chaque jour l'échéance du lendemain (« au rang 31 ou après, avant le mercredi 20 à 17h30 »), pas celle du jour 32. Elle ne tombe jamais trop tard, mais elle ne redonne plus la vraie date : celle-ci se lit à la passe d'inscription. `FORMAT.md` et D-185 disent « lue à la dernière passe » ; mieux vaut écrire « lue à la passe d'inscription, ou plus tôt si une passe suivante le dit ».
- **Entre 17h30 et 18h00 le jour de l'échéance,** l'outil dit déjà « échéance passée » alors que le jour n'est pas ouvert. C'est voulu (la marge), et cohérent avec « jamais de 17h30 à 18h30 ».
- **Les 30 minutes restent une hypothèse**, dite dans D-185 : la durée d'une mise en ligne n'est pas mesurée.

## 4. Les tests peuvent-ils échouer ?

**Oui.**

- **L'échéance :** cinq instants avec la phrase exacte attendue, dont 17h29 et 17h31 de part et d'autre de la borne, à l'inscription et au contrôle ; puis l'échec à 18h01 le 22.
- **C27 :** les deux relevés sans premier jour, un seul avec chaque date tapée ; trois jeux de confirmations, dont deux doivent échouer.
- **Le texte servi corrigé, avec base :** le refus « registre des entrées en retard », le blocage de l'outil, puis le chemin complet où la correction part.
- **Ce qui manque :** un test du scénario du constat 1 (deux inscriptions de suite), à ajouter avec sa correction.

## 5. D-185 dit-il vrai sur le code ?

- **Oui pour les points 1, 2, 4, 5, 6 et 7.**
  - Le point 1 dit maintenant « sauf quand aucune phrase fixe n'est attendue » : exact.
  - Le point 4 dit qu'une correction dont le rejugement passe est inscrite et part : exact, testé avec base.
  - Le point 7 donne le jeudi 21 janvier 17h30 : c'est ce que l'outil écrit.
- **Non pour deux phrases du point 3 :** la parenthèse sur C26 (constat 2), et « l'échéance lue à la dernière passe de l'outil », vraie seulement avec une inscription par mise en ligne (constat 1).

## Décisions antérieures touchées

- **D-185 (brouillon) :** deux phrases du point 3 à corriger.
- **D-181 point 3 :** non modifiée ; D-185 ne doit pas la présenter comme décidée.
- **Aucune autre.**

## Limites

- Je n'ai rien lancé et je n'ai pas vu les sorties des contrôles.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier : D-185 en entier, D-181 point 3, et les entrées lues aux deux premières revues.
- Je n'ai pas vérifié les chiffres du vrai lot donnés par Back-end pour R1 (trois passes, 2 constats confirmés à chaque fois) : je ne lis pas le lot.
- `entrees.py` et la procédure de Contenu restent non vérifiés (dossier interdit).
- Tout repose sur un premier jour au 21 ou au 22 décembre.
- Rien ici ne demande un essai avec de vraies personnes.
