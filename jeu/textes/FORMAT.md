# Le fichier des textes : format et contrôles (le jeu entier)

*Phase 0 de la construction (D-060), Back-end et Front-end, 15 octobre 2026, pour Contenu, qui remplit le fichier. Mis à jour le 16 octobre 2026 pour le jeu entier (D-062 ; étape 1, travail A, D-064) : le lot passe à environ 70 textes, les fenêtres de contrôle glissent sur tout le lot, le plafond par commission se compte par fenêtre, la tension « Tradition ou changement » suit l'arbitrage de D-064, les mots après « Entre » suivent E2, et un texte peut recevoir un erratum d'étiquette (règle 20). Les types exacts sont dans `jeu/src/contrat.ts`, partie 14 (`FichierTextes`). Un exemple inventé est à côté : `exemple.json`, inchangé. Aucun texte réel n'apparaît ici. Ce qui n'est tranché par aucune décision est marqué « (proposé) ». À relire par Contenu, puis par Cohérence et le Vérificateur. Mis à jour le 20 décembre 2026 avec l'import du lot (étape 2, travail 2-1, Back-end) : le chemin du lot (D-070), le fichier des confirmations (partie 7), les lectures de Back-end à confirmer par Contenu (partie 10), et deux arbitrages de l'équipe, une résolution sans commission (C1, C25) et un amendement adopté qui fait tomber le texte (C9). Mis à jour le 21 décembre 2026 (D-075, sortie sur l'App Store, Back-end) : le lot de lancement (partie 2, C4), le libellé entier d'une commission autrice (C5). Mis à jour le 22 décembre 2026 (D-074, point 3, Back-end) : le septième texte par commission (C25). Mis à jour le 26 décembre 2026 (D-162, D-164, D-166, D-170 ; Contenu, d'après les rapports de Back-end) : le registre des entrées de C21 (partie 7). Mis à jour le 1er janvier 2027 (D-197, points 1 et 2, Back-end) : le délai entre le vote et le service (C26) ; les votes de l'Assemblée précédente, leur marque et leurs groupes (parties 2, 3 et 4 ; C15, C22, C27).*

## En bref

- **Un seul fichier JSON**, `jeu/textes/a-ne-pas-ouvrir/lot-test.json`, dans le dossier caché du dépôt (D-070), avec environ 70 textes : 3 d'entrée, communs à tous les cercles pendant le test (D-065, point 2 ; partie 3), au moins 56 du jour, au moins 3 de réserve ; un lot de lancement, qui ouvre le jeu et s'allonge ensuite, en a moins (partie 2). Le test dure au moins huit semaines (D-062) ; les nombres exacts sont fixés par Contenu avec le lot (plan de D-064 : « environ 70 textes, de quoi couvrir deux mois et demi de jeu, plus une réserve »). La version de test en prévoyait 34 (D-058, remplacé par D-062).
- **Contenu l'écrit dans le dépôt ; le serveur l'importe au démarrage.** Le chemin va dans un seul sens. Aucun agent ne touche la base (D-048). En ligne, le serveur lit toujours ce fichier ; en local, il lit `exemple.json`, sauf si le réglage `FICHIER_TEXTES` nomme un autre lot (`jeu/DECISIONS-TECHNIQUES.md`, 1.17).
- **Chaque texte porte ses faits, jamais ses phrases.** Le serveur tire de ces faits les phrases à l'écran : la ligne du vote, « Proposé par … », la phrase du jour. Les mots restent donc les mêmes partout.
- **32 contrôles automatiques** vérifient le fichier avant toute mise en ligne (partie 7). Ceux du lot glissent sur des fenêtres de quatre ou huit semaines, comme les règles qu'ils appliquent. Quatre points restent humains (partie 8).
- **Le dépôt est public** : les textes et les votes à venir y sont lisibles (limite déjà dite au porteur, `docs/etape-6/plan-version-test.md`, partie 1). Si le porteur joue, il n'ouvre pas ce dossier.

## 1. Règles d'écriture

- **UTF-8**, sans marque d'ordre des octets, chaînes en forme normale NFC.
- **Typographie simple dans le fichier** : apostrophe droite `'`, espaces ordinaires, guillemets « » permis à l'intérieur d'une raison, sans espace insécable. Le serveur pose l'apostrophe courbe et les espaces insécables à l'affichage (E10), comme aux essais. Une seule écriture dans le fichier évite deux formes du même mot.
- **Clés ASCII**, en français sans accents (`lienScrutin`, `feminin`). Aucune clé en plus, aucune en moins : le contrôle C1 refuse le fichier. Une seule clé peut manquer : `lot.lancement` (partie 2).
- **Dates** : « AAAA-MM-JJ ».

## 2. La structure

```json
{
  "format": "elenchos-textes/1",
  "lot": { "nom": "test", "exemple": false, "etat": "final", "date": "2026-11-10" },
  "groupes": [ { "libelle": "…", "chambre": "assemblee", "legislature": 17, "identifiant": "PO…" } ],
  "commissions": [ { "libelle": "commission …", "identifiant": "PO…" } ],
  "textes": [ { … }, { … } ]
}
```

- `lot.etat` : `provisoire` tant que les vérifications ne sont pas finies, puis `final`. **En ligne, le serveur refuse un lot `provisoire` ou `exemple`** (C31).
- `lot.lancement` (facultatif ; ajout du 21 décembre 2026, D-075) : `"lancement": true` dans l'objet `lot`, par exemple `"lot": { "nom": "lancement", "exemple": false, "etat": "final", "date": "2026-12-21", "lancement": true }`. Il marque un **lot de lancement** : un lot court, qui ouvre le jeu et sera allongé par la fin. Absent ou `false`, rien ne change. Avec lui :
  - **C4** demande 3 textes d'entrée, **au moins 7 textes du jour**, et aucune réserve (une réserve reste permise ; C28 la contrôle alors comme d'habitude) ;
  - **les contrôles à fenêtre** (C20 et C21 : 28 textes du jour ; C23 : 56 ; C22 : 84, ou le lot entier jusque-là) tournent comme d'habitude sur chaque fenêtre complète. Quand le lot est plus court que la fenêtre, ils jugent **ce qui reste possible** : ils ne bloquent que si la première fenêtre complète échouera quoi qu'on ajoute à la fin. Exemple pour C20 : 7 textes du jour dont 1 rejet passent (21 textes à venir, de quoi atteindre 10 rejets sur 28) ; 19 rejets sur 20 textes du jour bloquent (plus de 18 sur 28, quoi qu'on ajoute). C24 (à confirmer) et C25 (un plafond, déjà exact sur un lot court) ne changent pas ;
  - une note C4 « lot de lancement » rappelle le nombre de textes du jour et de réserve.
  - **Limite** : chaque contrôle juge seul ce qui reste possible ; la suite qui sauve l'un n'est pas cherchée pour tous à la fois, et au-delà de la première fenêtre complète, la fin du lot n'est jugée qu'au prochain allongement. Contenu compose donc l'allongement en relançant l'outil (partie 7) sur le lot allongé.
  - **L'allongement** : le lot suivant reprend à l'identique chaque texte déjà servi (même rôle, même rang, même contenu, C30 et C32) et ajoute des textes du jour à la suite, et la réserve. Il garde `"lancement": true` tant qu'il a moins de 56 textes du jour ou moins de 3 textes de réserve ; ensuite, la clé s'enlève. Chacun de ses votes précède son service du délai de C26 (partie 7).
- `groupes` et `commissions` : les listes fermées des noms permis (E5), comme au second essai. Chaque nom employé dans un texte y figure ; chaque ligne y sert au moins une fois. Un libellé de groupe figure au plus une fois par chambre et par législature : un groupe de l'Assemblée précédente qui portait le nom d'un groupe d'aujourd'hui a sa propre ligne, avec `legislature` à 16 et l'identifiant de son organe (D-197, point 2 ; partie 4). Le groupe d'une raison se cherche dans la législature du scrutin de son texte (C15).

## 3. Un texte, champ par champ

| Champ | Contenu | Règle |
|---|---|---|
| `id` | « T01 » à « T99 » | unique, stable : c'est l'identifiant que voient le serveur et l'interface |
| `role` | `entree`, `jour` ou `reserve` | 3, au moins 56, au moins 3 (C4) |
| `rang` | entrée : 1 à 3, l'ordre du défi ; jour : 1 à n, l'ordre du calendrier ; réserve : 1 à r | le texte du jour de rang k s'ouvre à 18h le k-ième jour du test, à partir de la date du premier jour, saisie par le porteur. Comme il s'ouvre à 18h, c'est le texte du jour de jeu suivant (`regles.md`, section 2 ; CONTRAT.md, partie 3) : avec un premier jour P, le texte du jour de jeu d est celui de rang d − P. Un lot plus long que le test se complète en fin de calendrier (rangs suivants), sans toucher aux textes déjà ouverts (C30) |
| `titre` | le titre affiché | 60 points de code au plus, sans « : » (E8) |
| `lignes` | les trois lignes du résumé | exactement trois, 90 points de code au plus chacune (comme au second essai) |
| `tension` | un des huit codes (partie 6) | jamais affiché |
| `sens` | 0 si être favorable sert le pôle 0 de la tension, 1 s'il sert le pôle 1 | jamais affiché |
| `commission` | la commission saisie au fond, un `libelle` de `commissions` ; `null` pour une résolution sans commission (`vote.objet` = `resolution`), et pour elle seule (arbitrage de l'équipe, octobre 2026 ; C1) | sert au plafond de 6 textes par commission (C25 ; un septième par exception, D-074 point 3) ; les résolutions sans commission y forment ensemble un groupe à part, sous le même plafond, sans cette exception |
| `auteur` | voir ci-dessous | mandat et groupe au dépôt (E5) |
| `vote` | voir ci-dessous | le texte est déjà voté (E11) |
| `scrutin` | `{ legislature, numero }` : les numéros de la législature et du scrutin dans l'open data | unique dans le lot ; `legislature` à 16 marque un vote de l'Assemblée précédente (2022-2024, D-197 point 2 ; C27). C'est la seule marque : la date du vote ne la remplace jamais, et le lien du scrutin la suit (C7) |
| `lienScrutin` | la page officielle du scrutin | montrée après 18h seulement (`produit.md`, section 9) |
| `raisons` | quatre raisons (partie 4) | deux de chaque côté (D-034) |
| `erratum` | `null`, ou `{ date, sorte, texte }` | règle 20 : `revele` (erreur sur ce qu'on apprend à 18h : la fiche porte la ligne d'erratum) ; `repondu` (erreur sur ce à quoi on a répondu : le texte sort des portraits, la fiche porte la ligne, l'Historique sa mention) ; `etiquette` (erreur sur le pôle d'une raison ou le sens du texte, jamais montrés : les curseurs sont recalculés, la fiche ne montre rien). Un seul erratum par texte : le plus récent ; un `repondu` ne redevient jamais une autre sorte (C30) |
| `empreinte` | SHA-256 du texte (partie 5) | recalculée par le contrôle |

**`auteur`**, quatre formes, reprises du second essai :

| Forme | Phrase faite par le serveur |
|---|---|
| `{ "type": "depute", "nom", "feminin", "groupe", "depot" }` | « Proposé par {nom}, {député \| députée}, {groupe}. » ; `groupe` à `null` : « … sans groupe. » |
| `{ "type": "senateur", "nom", "feminin", "groupe", "depot" }` | « Proposé par {nom}, {sénateur \| sénatrice}, {groupe}. » ; `groupe` jamais `null` |
| `{ "type": "gouvernement", "depot" }` | « Proposé par le Gouvernement. » |
| `{ "type": "commission", "libelle", "depot" }` | « Proposé par la {libelle}. » |

`depot` est le jour du dépôt : le groupe est celui de ce jour-là (règle du moment, E5). Un groupe renommé depuis, ou quitté depuis : même règle que pour les raisons (partie 4, « Un groupe qui a changé depuis »).

**Les trois textes d'entrée, communs à tous les cercles pendant le test.** C'est une **suspension, pour le test, de `onboarding.md` et de la règle 15**, qui fixent trois textes par cercle à sa création : retenue par Game design, arbitrée par l'équipe et consignée dans D-065 (point 2), renversable par le porteur ; `contenu-test.md` (partie 8) la rangeait déjà parmi les décisions touchées. **À rétablir pour la version publique** : quelques trios en rotation, pour les créateurs jamais invités. Pendant le test, elle a trois effets, voulus :
- les textes d'entrée d'un cercle créé par un joueur déjà inscrit sont ceux de sa propre entrée, auxquels il a déjà répondu (`CONTRAT.md`, 2.6) ;
- un joueur inscrit qui rejoint un autre cercle n'a rien à redonner : ses trois réponses sont reprises (règle 15) ;
- le lot n'a besoin que de trois textes d'archive clivants, vérifiés une fois.

Le prix : la barre d'un joueur qui rejoint un second cercle n'avance pas pendant ce défi, et l'exemple de la règle 15 (une réponse reprise sur trois) ne peut pas se produire. Le format porte déjà plusieurs trios sans changer de forme (rangs d'entrée 1 à 3k, un trio par cercle) ; seul C4 changera.

**`vote`**, repris du second essai : `objet` (`texte`, `article`, `amendement`, `motion`, `resolution`), `issue` (`adopte`, `rejete`), `etape` (`navette`, `definitif`, `aucune`), `date`, `suite` (`null`, `texte_tombe`, `texte_retire`), et un champ nouveau, `rejetDeProcedure`. Il vaut `true` seulement pour une motion de rejet adoptée par les partisans du texte pour un motif de procédure, qui ne compte pas comme un rejet (D-028, règle d'application de Contenu). Les combinaisons permises sont celles du second essai (C9), plus une : un amendement adopté qui fait tomber le texte entier le jour même (la suppression d'un article unique, par exemple) porte `suite: texte_tombe`, comme un article rejeté (arbitrage de l'équipe, 20 décembre 2026, relevé par Contenu : la ligne du vote doit dire vrai). Le serveur en tire « Texte adopté. » ou « Texte rejeté. », puis la ligne datée avec l'étape (« Le 9 octobre 2024. Le Sénat devait encore voter. », E4). **Les voix sous le vote ne figurent pas** : E4 reste ouvert (`produit.md`, « Ce que ces décisions laissent à régler »). Si UX et Contenu retiennent les voix, un champ `voix` s'ajoutera.

## 4. Les raisons

Chaque raison :

| Champ | Contenu |
|---|---|
| `id` | `r1` à `r4`, chacun une fois, dans l'ordre que Contenu veut |
| `cote` | `pour` (l'argument défend une position favorable) ou `contre` |
| `pole` | la valeur que sert l'argument : `0`, `1`, ou `"aucun"` pour une raison pratique, hors de la tension |
| `texte` | l'argument, sans guillemets, terminé par « . », « ? » ou « ! » ; 110 points de code au plus (proposé, à vérifier sur un iPhone SE en phase 1) |
| `depute` | `{ nom, feminin, groupe, elision }` ; `groupe` à `null` pour un non-inscrit ; `elision` vaut `de` ou `d'` (« l'argument de Julien Barre », « l'argument d'Alice Exemple ») |
| `source` | `{ adresse, date, extrait }` : la page du compte rendu, le jour de la séance (le groupe est celui de ce jour-là), et les mots du député, recopiés tels quels, 600 points de code au plus |

**Un groupe qui a changé depuis la séance** (règle précisée le 22 décembre 2026 par Contenu, à la demande de l'orchestrateur, après une vérification de fidélité ; elle tient la pratique du lot). Le groupe reste celui du jour de la séance (du dépôt pour l'auteur) ; seul son nom peut être celui d'aujourd'hui :
- **un député qui a quitté son groupe** depuis la séance (devenu non-inscrit, ou passé dans un autre groupe) garde le groupe du jour où il a parlé : c'est en son nom qu'il a parlé, et C22 compte la raison pour ce groupe. La note de la fiche dit le départ et sa date ;
- **un groupe qui a seulement changé de nom** (le même groupe, que l'open data range sous un nouvel organe : l'ancien se ferme la veille du jour où le nouveau s'ouvre, et ses membres passent de l'un à l'autre) s'écrit sous son nom actuel, celui de la liste `groupes` et de la copie des organes (C15). Sinon le même groupe aurait deux libellés dans le lot, et C22 le compterait comme deux groupes. La note de la fiche dit l'ancien nom.
- **un texte de l'Assemblée précédente** (`scrutin.legislature` à 16, partie 3 ; D-197, point 2) : chaque groupe s'écrit sous son nom à la date du vote (du dépôt pour l'auteur), le libellé de l'organe de la XVIe législature dont le député était membre ce jour-là, même si le groupe a changé de nom ensuite (D-196, point 10 ; Juridique, `docs/etape-6/rapports/sources-apres-jour-31-juridique.md`, partie 2, condition 2). La règle du nom actuel, au point précédent, ne vaut que pour l'Assemblée actuelle : les raisons de ces textes ne comptent pas en C22, et leur égalité se mesure avec la table de correspondance des groupes de Contenu. Le mot « député » n'est vrai qu'à la date du vote ; ses mots à l'écran sont à fixer par UX (Juridique, même condition).

**Attendue ou inattendue (D-034) : ce n'est pas un champ, cela se calcule**, comme au second essai. Le côté `pour` sert le pôle `sens`, le côté `contre` le pôle `1 − sens`. Une raison est *attendue* si son `pole` est celui que sert son côté, *inattendue croisée* s'il est l'autre, *inattendue pratique* s'il vaut `"aucun"`. Un champ de plus créerait une seconde vérité à tenir d'accord avec la première.

**L'ordre d'affichage n'est choisi par personne** (proposé). `projet.md` §8 veut un ordre « tiré une fois par texte, identique pour tous ». Le serveur range les quatre raisons selon l'empreinte SHA-256 de « `elenchos|ordre-raisons|{id du texte}|{id de la raison}` », de la plus petite à la plus grande ; le rang 1 à 4 en découle. Cet ordre ne dépend que des deux identifiants : il ne bouge pas si le texte est corrigé, et chacun peut le refaire.

**L'extrait ne va jamais au téléphone.** Il sert aux vérifications de fidélité (Contenu, Vérificateur) et, plus tard, au registre public (`projet.md` §8). La fiche (5.4) montre les raisons et leurs députés, pas les extraits ; l'envoyer ajouterait un champ que l'écran ne montre pas (P-27). Le lien « Sources : extraits des débats » de la maquette 5.4 mène au registre public, quand il existera (`projet.md` §8).

## 5. L'empreinte

`empreinte` est le SHA-256, en hexadécimal, du **JSON canonique** du texte privé de son champ `empreinte` :
- clés triées dans l'ordre de leurs octets (elles sont toutes en ASCII) ;
- aucune espace hors des chaînes ;
- nombres entiers écrits en décimal ;
- chaînes en NFC, échappées comme le fait `JSON.stringify`.

C'est la forme canonique des essais (S1, partie 1.1). L'exemple donne deux empreintes calculées ainsi.

**À l'import** (proposé ; Back-end) :
- un texte dont l'empreinte n'a pas changé n'est pas touché : relancer l'import ne change rien ;
- un texte **pas encore ouvert** peut changer librement : c'est ainsi qu'on le remplace par sa version corrigée ou par un texte de la réserve, avant qu'il soit servi (règle 20) ;
- un texte **déjà ouvert** ne change qu'avec un `erratum` nouveau ; sinon l'import entier est refusé, et le serveur garde le lot précédent. Le retrait des portraits (`repondu`) ou le recalcul des curseurs (`etiquette`) se fait hors de 15h–19h et jamais le dimanche, comme une mise en ligne (règle 20).

## 6. Les huit tensions et leurs mots

Les mots sont ceux de la règle 16, avec D-053 (point 3). Le serveur les tient dans une seule table (`TENSIONS`, `jeu/src/contrat.ts`) ; le fichier ne porte que le code.

| Code | Pôle 0 | Pôle 1 | Après « Entre » |
|---|---|---|---|
| `S` | la sécurité | la liberté | sécurité et liberté |
| `EM` | l'égalité | le mérite | égalité et mérite |
| `SR` | la solidarité collective | la responsabilité individuelle | solidarité collective et responsabilité individuelle |
| `P` | la précaution | l'innovation | précaution et innovation |
| `T` | la tradition | le changement | tradition et changement |
| `SO` | l'indépendance | l'ouverture | indépendance et ouverture |
| `EP` | l'État | le privé | État et privé |
| `L` | la décision locale | la décision nationale | décision locale et décision nationale |

La colonne « Après « Entre » » donne le libellé unique de chaque valeur (E2, règle 16), sans son article : c'est la lettre de `regles.md` (J9, « Entre décision locale et décision nationale, … »). Elle remplace la forme courte de l'essai (« local et national », « solidarité et responsabilité »), que `tensions.md` (partie 1) disait à confirmer pour le produit, et qui donnait deux libellés à une même valeur. Elle sert à la phrase du dimanche, désormais dans le jeu (D-062). La phrase du jour emploie les deux premières colonnes, avec « à le » contracté en « au ».

## 7. Les contrôles automatiques

Ils tournent à chaque changement du fichier, dans le contrôle du code (`npm run controle`), sur GitHub avant toute mise en ligne, et à chaque import (`jeu/src/serveur/controles-textes.ts`, une seule source). « Bloquant » : le fichier est refusé. « À confirmer » : le contrôle relève, et Contenu confirme, constat par constat, dans le fichier des confirmations (ci-dessous) ; sans confirmation, c'est bloquant. Un lot `exemple: true` ne passe que les contrôles marqués « texte », sans la fidélité à l'open data de C15. Là où Back-end a dû lire une règle pour l'écrire en programme, la lecture est dans la partie 10, marquée « lecture de Back-end, à confirmer par Contenu ».

**Le fichier des confirmations.** Il s'appelle `confirmations.json` et se place à côté du lot (`jeu/textes/a-ne-pas-ouvrir/confirmations.json`) :

```json
{ "format": "elenchos-confirmations/1", "confirmations": ["C17:T12:1a2b3c4d:raisons[2].texte"] }
```

- **Une clé par constat confirmé**, en quatre morceaux ; l'endroit peut lui-même contenir « : ». Dans l'ordre, séparés par « : » : le numéro du contrôle ; le texte (`lot` pour un constat sur le lot) ; les huit premiers caractères de l'empreinte recalculée du texte (`-` pour un constat sur le lot ; pour deux textes qui se suivent, en C24, quatre caractères de chacun) ; l'endroit (pour le septième texte de C25, il porte aussi l'empreinte des sept textes, partie 10). Contenu ne l'écrit pas à la main : l'outil la donne à côté de chaque constat à confirmer (« [clé …] »).
- **Un texte modifié perd ses confirmations** : son empreinte change, donc ses clés aussi. Contenu reconfirme après chaque correction.
- Une clé qui ne répond à aucun constat est relevée en note (« confirmation sans objet »). Un fichier illisible ne confirme rien : l'outil échoue, et le serveur importe sans aucune confirmation.

**L'outil.** `node outils/controle-textes.ts [fichier …] [--premier-jour AAAA-MM-JJ] [--confirmations fichier] [--organes fichier] [--comptes] [--lancement]`, lancé dans `jeu/`. Sans fichier : `exemple.json`, et le vrai lot s'il est là.
- Il n'écrit jamais une valeur du fichier : des numéros de contrôle, des identifiants de texte (« T12 »), des endroits (« raisons[2].texte ») et des motifs d'une liste fermée. Avec `--comptes`, des nombres seulement : c'est ainsi que le lancent les agents qui ne lisent pas le lot.
- `--premier-jour` fait tourner C26 et l'âge des votes de C27, qui sinon attendent l'import. Sans lui tournent quand même, en C27, les bornes des deux Assemblées, le relevé de chaque texte de l'Assemblée précédente et la cible d'un texte sur trois : le contrôle du code les voit.
- `--lancement` contrôle le lot comme s'il portait `"lancement": true` (partie 2), sans toucher au fichier : avant la mise sous scellés, Contenu voit ce que donnerait le lot de lancement.
- `--organes` : la copie réduite de l'open data, pour la fidélité de C15 et le nombre de groupes de C22, au format `{ "format": "elenchos-organes/1", "groupes": [{ "identifiant": "PO…", "libelle": "…", "chambre": "assemblee", "legislature": 17 }] }` (`legislature` à `null` pour le Sénat), tirée par Contenu de sa copie d'AMO.
- Un lot `provisoire` est seulement décrit : il ne part jamais en ligne (C31). Un exemple en défaut, ou un lot `final` en défaut, fait échouer le contrôle du code, donc aussi la fabrication pour TestFlight et la mise en ligne.


**Le registre des entrées (C21 ; D-162, D-164, D-166, D-170).** Il s'appelle `entrees.json` et se place à côté du lot. Il est écrit par l'outil (`--inscrire-entrees`), jamais à la main ; Contenu le lit (ses outils, `a-ne-pas-ouvrir/outils/entrees.py`, rendent les mêmes verdicts : le test 15, sur les cas communs `jeu/tests/socle/c21-cas-communs.json`). Sans registre, C21 juge le lot entier, comme avant (la ligne C21 ci-dessous) ; illisible, la même règle, une note, et l'outil échoue.

```json
{ "format": "elenchos-entrees/1", "phraseFixe": "…", "premierJour": "2027-02-15",
  "entrees": [{ "id": "T12", "rang": 9, "rangEntree": 9, "cle": "1a2b3c4d" }] }
```

- **Les clés, toutes obligatoires, aucune autre.** `phraseFixe` : la chaîne exacte de la phrase fixe, non vide, en NFC, ou `null` si le serveur ne la compte pas. `premierJour` : le premier jour du lot, une date valide « AAAA-MM-JJ », donnée à l'inscription ; un autre premier jour est ensuite refusé (« premier jour différent du registre »). Une ligne par texte du jour, dans l'ordre des rangs : `rang` (entier, au moins 1), `rangEntree` (le rang au socle, ou celui du dernier jugement à l'entrée), `cle` (huit chiffres hexadécimaux), et `"saute": true` pour un texte placé à un rang dont le jour s'est ouvert vide. Un identifiant ou un rang en double, une date invalide ou une clé de trop rendent le registre illisible.
- **La clé de formes** : les 8 premiers caractères hexadécimaux du SHA-256 (en UTF-8) du JSON canonique de `["elenchos-formes/1", premier mot, vote.objet, issue ou null pour un rejet de procédure, porte la phrase]`. Le premier mot du titre est coupé à la première espace simple et mis en minuscules. Une ligne porte la phrase si elle est égale à la phrase fixe, ligne entière, en NFC ; un rejet de procédure ne porte aucune forme.
- **Le jugement à l'entrée.** Un texte du jour est sauté (marqué à son rang), servi (son jour est ouvert), entré (même rang, même clé), ou il entre. Les textes qui entrent sont jugés dans l'ordre des rangs, pour chaque forme qu'ils portent, sur chaque fenêtre de 28 rangs **complète** qui contient leur jour : [d, d + 27], d ≥ 1, qui finit au plus tard au dernier jour placé avant la passe ou au rang du texte jugé s'il est plus grand. Un rang déjà placé avant la passe le reste, que son texte soit rejugé, ou retiré et remplacé dans la même passe ; ce texte n'y compte pas, comme un jour sauté. Un texte qui entre avec lui à un rang plus grand ne compte dans aucun compte. Un lot de moins de 28 jours placés n'est jugé pour aucune forme. Les trois clauses de D-155 point 1 s'appliquent. Un texte inscrit qui a changé est rejugé (note « entrée rejugée ») ; une ligne sans texte bloque.
- **L'écart** (D-164 point 5) : zéro sous trois textes ; sinon, le tiers de leur nombre arrondi au-dessus, moins le côté le plus petit, au moins zéro. La note « écart de deux textes ou plus » (`sorte:fenetre:N:ecart:E`), la mesure et la condition du décalage lisent les fenêtres qui finissent au plus 7 jours après le dernier rang écrit ; sous 21 rangs écrits, aucune. L'échange lit toutes les fenêtres, finies ou non. Notes aussi : « forme vieillie ». Les constats ne citent jamais une forme.
- **Les déclarations** (`--deplacements`, `--apres-retrait`, `--sautes`, `--retraits`), appliquées au registre avant le contrôle : un décalage se compte depuis le rang d'entrée seul, pas depuis la ligne ; il est à un rang au plus de ce rang, et il peut passer de l'autre côté de ce rang en une seule déclaration, sous la condition de D-166 point 1 (exemple : un texte entré au rang 5, puis décalé au rang 4, peut être déclaré au rang 6) ; un échange de deux textes déclarés, voisins compris, passe si aucun compte de forme ne bouge, chacun prenant le rang d'entrée de l'autre ; après un retrait (`--apres-retrait`), le second décalage reste d'un rang depuis sa ligne, dans le même sens que le premier, et chaque rang jusqu'à la case retirée, la case comprise, est tenu par un décalage déclaré dans ce sens (une chaîne de décalages jusqu'à la case) ; un retrait retire la ligne, et son rang reste placé pour la passe ; un texte qui n'a pas bougé, ou servi, est refusé.
- **L'inscription.** Toute inscription, socle compris, demande `--premier-jour` ; une date invalide fait échouer l'outil. L'outil écrit la ligne « Servis » (combien de textes il tient pour servis, jusqu'à quel rang, combien sont sautés : des nombres). Le socle : une fois, à la fusion, sur le lot de `main` : `--inscrire-entrees --premier-jour … --phrase-fixe "…" --phrase-attendue <liste de Contenu>`. Ensuite, chaque changement du lot part avec son registre réinscrit (`--inscrire-entrees --premier-jour …`) ; sans cela, le contrôle échoue.
- **L'import** compare les textes sautés du registre au calendrier de la base et refuse tout désaccord ; il refuse aussi un lot final dont le registre est en retard (« registre des entrées en retard »).
- **La mise en ligne des textes, deux gestes de plus** (troisième revue du registre). **Avant le socle**, la valeur du réglage `PREMIER_JOUR` chez l'hébergeur est confirmée, et le socle s'inscrit avec cette valeur exacte (`--premier-jour`). Un premier jour mal donné au socle ne se corrige par aucune option : on efface le registre et on refait le socle. **Après la mise en ligne**, on vérifie au journal du serveur que les textes sont importés (« textes importes » ; « textes inchanges » après un simple redémarrage), et non refusés (« textes refuses » : le jeu garde alors le lot précédent). Entre les deux, la règle d'exploitation de D-166 point 3 (l'heure de l'import et les textes à déclarer sautés) tient.
- **Les cas communs** (format `elenchos-cas-c21/1`) : un lot de base de 40 jours, ses clés, et des cas ; un cas avec déclarations porte `declarations` (le registre d'avant et les listes des options) et `attendu.declarations` (refus, variante stricte, rangs retirés dans la passe).

**A. La forme**

| # | Contrôle | Source | Sorte |
|---|---|---|---|
| C1 | JSON valide ; clés exactement celles de `FichierTextes`, sans clé en plus ni en moins ; `format` = `elenchos-textes/1` ; `commission` à `null` seulement pour une résolution (`vote.objet` = `resolution`) | ce document ; résolution sans commission : arbitrage de l'équipe (octobre 2026) | bloquant, texte |
| C2 | Chaînes en NFC ; ni espace au bord, ni espace double ; ni caractère de contrôle, ni caractère invisible, ni espace insécable, ni apostrophe courbe ; aucune marque `A_ECRIRE`, `TODO`, `[`, `]` | partie 1 | bloquant, texte |
| C3 | `id` unique, de forme `T` suivi de deux chiffres ; `rang` contigu dans chaque rôle (1 à 3, 1 à 28, 1 à 3) ; `r1` à `r4` chacun une fois | partie 3 | bloquant, texte |
| C4 | 3 textes d'entrée ; au moins 56 du jour ; au moins 3 de réserve. Lot de lancement (`lot.lancement`, partie 2 ; D-075) : 3 d'entrée, au moins 7 du jour, réserve facultative. Relevé en plus, sans bloquer : le nombre de jours de jeu que le lot couvre après la date du premier jour ; pour un lot de lancement, la note « lot de lancement » | D-062 (au moins huit semaines de test) ; nombres exacts : Contenu, avec le lot ; trio commun pendant le test : partie 3, D-065 (point 2) | bloquant, lot |
| C5 | Longueurs : titre ≤ 60, chaque ligne ≤ 90, raison ≤ 110 (proposé), extrait ≤ 600, nom ≤ 60, groupe ≤ 70, commission ≤ 400 points de code (jamais affichée ; libellé entier de l'organe, arbitrage de l'équipe du 20 décembre 2026), libellé d'une commission autrice (`auteur.libelle`) ≤ 320 (libellé entier, affiché à la révélation ; demande de Contenu du 21 décembre 2026) | second essai ; raison : proposé | bloquant, texte |
| C6 | Titre sans « : » ; raison terminée par « . », « ? » ou « ! », sans guillemets autour | E8 ; essais | bloquant, texte |
| C7 | `lienScrutin` et chaque `source.adresse` en `https://www.assemblee-nationale.fr/…`, au motif du premier essai ; `lienScrutin` égal à `…/dyn/{legislature}/scrutins/{numero}` | essais ; P-09 (rien d'ailleurs) | bloquant, texte |
| C8 | Dates valides ; `auteur.depot` ≤ `vote.date` ; `source.date` ≤ `vote.date` | ce document | bloquant, texte |
| C9 | Combinaisons permises de `objet`, `issue`, `etape` et `suite` (tables du second essai). `suite` : `texte_tombe` pour un article rejeté ou un amendement adopté, toujours avec l'étape `aucune` ; `texte_retire` pour un article ou un amendement ; `null` partout ailleurs. `rejetDeProcedure` vrai seulement pour `objet: motion`, `issue: rejete` | second essai (simulation-2.md, §7.10) ; amendement adopté : arbitrage de l'équipe (20 décembre 2026), qui élargit la convention du second essai (« seulement pour un article rejeté ») ; D-028 | bloquant, texte |
| C10 | `scrutin` unique dans le lot ; titres distincts | ce document | bloquant, lot |
| C11 | Chaque `empreinte` égale à celle recalculée | partie 5 | bloquant, texte |

**B. Un texte**

| # | Contrôle | Source | Sorte |
|---|---|---|---|
| C12 | `tension` parmi les huit codes ; `sens` à 0 ou 1 | règle 16 | bloquant, texte |
| C13 | Deux raisons `pour`, deux `contre` ; de chaque côté, au moins une attendue ; autant d'inattendues des deux côtés, 0 ou 1 ; `"aucun"` seulement sur une inattendue, une fois par côté au plus | D-034 ; contrôles du second essai | bloquant, texte |
| C14 | Les groupes des quatre raisons sont différents ; un non-inscrit au plus par texte | `projet.md` §8 ; D-044, point 3 | bloquant, texte |
| C15 | Chaque `groupe` (auteur et raisons) est un `libelle` de `groupes`, de la bonne chambre, chaque commission (sauf `null`, C1) un `libelle` de `commissions` ; chaque ligne des deux tables sert ; un sénateur a un groupe. **La législature** (D-197, point 2) : le groupe d'une raison est une ligne de la législature du scrutin de son texte (sinon « législature du groupe ») ; celui de l'auteur, une ligne de n'importe quelle législature, puisque le dépôt peut précéder la législature du vote (un texte déposé en 2023, adopté, puis voté de nouveau en 2025) ; un libellé figure au plus une fois par chambre et par législature. **Fidélité à l'open data** : avec la copie locale des organes (`amo`), le groupe est le `libelle` de l'organe dont l'élu était membre le jour du dépôt ou de la séance, jamais un sigle ; repli sans copie locale : la liste des codes interdits du second essai | E5 ; second essai, partie 2.10 ; D-197, point 2, et D-196, point 10 (le groupe sous son nom à la date du vote) | bloquant (fidélité : lot) |
| C16 | `elision` : `d'` devant une voyelle, `de` devant une consonne ; un nom qui commence par « H » ou « Y » est à confirmer (h muet, son y) | second essai, partie 2.11 | à confirmer, texte |
| C17 | Aucun mot de valeur employé dans une raison (« sécurité », « liberté », « égalité », « mérite », « solidarité », « responsabilité », « précaution », « innovation », « tradition », « indépendance », « souveraineté », « ouverture », « État », « privé », « marché » ; « changement », « local », « national » relevés aussi) ; les noms propres d'une liste fermée passent (« Conseil d'État », « États-Unis ») | E2 ; `tensions.md`, partie 1 | à confirmer, texte |
| C18 | Noms de pays et de nationalités dans le titre et les lignes, relevés | D-053, point 2 (jamais un texte qui vise une nationalité) | à confirmer, texte |

**C. Le lot**

| # | Contrôle | Source | Sorte |
|---|---|---|---|
| C19 | Les trois textes d'entrée : trois tensions différentes, au moins un rejet (un rejet de procédure ne compte pas) | règle 15 ; D-028 | bloquant, lot |
| C20 | Sur les textes du jour, dans l'ordre du calendrier, chaque fenêtre glissante de 28 textes : rejets entre un tiers et deux tiers (10 à 18 sur 28), rejets de procédure non comptés. Relevé en plus, sans bloquer : les échanges d'un texte du jour contre un texte de réserve qui sortiraient des bornes. Lot de lancement plus court que la fenêtre : ce qui reste possible (partie 2) | D-028 ; règle 6 | bloquant, lot |
| C21 | Règle de forme. Avec le registre des entrées (plus haut), chaque texte est jugé une fois, à son entrée (D-162 ; D-170). Sans registre, la règle d'avant : pour chaque forme reconnaissable par programme (premier mot du titre ; `vote.objet`), dès 3 occurrences dans une fenêtre glissante de 28 textes du jour, adoptés et rejetés chacun entre un tiers et deux tiers ; sinon la forme est réécrite. Lot de lancement plus court que la fenêtre : ce qui reste possible (partie 2) | D-041 ; `produit.md`, règles d'écriture (« trois occurrences en quatre semaines ») | bloquant, lot |
| C22 | Égalité entre groupes, sur les textes d'entrée et du jour : chaque groupe de la législature fournit entre deux tiers et quatre tiers de la part égale des raisons, non-inscrits hors du compte. Le nombre de groupes vient de la copie locale de l'open data ; un groupe absent du lot compte zéro (proposé : la fenêtre de douze semaines de D-044 est plus longue que le lot, qui en couvre neuf à dix ; on l'applique au lot entier ; si le lot dépasse douze semaines, à chaque fenêtre glissante de 84 textes du jour). Lot de lancement plus court que la fenêtre : ce qui reste possible (partie 2). **Les textes de l'Assemblée précédente** (C27) sont hors du compte, avec les autres législatures, et relevés dans la même note (« autre législature ») : leur égalité se mesure avec la table de correspondance des groupes de Contenu | D-044, point 3 ; règle 7 ; pour les textes de l'Assemblée précédente, D-197, point 2, qui modifie D-044, point 3 | bloquant, lot ; s'il échoue, la question revient au porteur, car elle touche D-044, point 3 (D-062, point 5) |
| C23 | Pour chaque tension, dans chaque fenêtre glissante de 56 textes du jour (huit semaines), autant de textes de sens 0 que de sens 1, à un près ; sur le lot entier s'il est plus court. **Exception pour `T`** : les textes de sens 0 (favorable sert la tradition) font au moins un quart des textes `T` de la fenêtre, soit 1 pour 3 au plus (D-064, arbitrage de l'équipe, qui relâche E9 sur cette seule tension, faute de textes récents « tradition »). Lot de lancement plus court que la fenêtre : ce qui reste possible (partie 2) | E9 ; règle 16 ; D-064 | bloquant, lot |
| C24 | Chaque tension entre ⌊n/8⌋ − 1 et ⌈n/8⌉ + 1 fois parmi les n textes du jour (proposé : le seuil de netteté, règle 17, est calé sur huit tensions qui circulent à parts égales ; sur un lot de 63 textes du jour, 6 à 9 par tension) ; jamais la même tension deux jours de suite (comme les cercles simulés de `regles.md`, section 5) | règles 16 et 17 ; `regles.md`, section 5 | à confirmer, lot |
| C25 | Six textes au plus par commission dans chaque fenêtre glissante de 28 textes du jour, les trois textes d'entrée comptés avec la première (proposé : sur environ 70 textes, six par commission en tout serait impossible ; la proportion du plafond de D-060 est gardée). Les résolutions sans commission comptent ensemble, comme une commission de plus ; une résolution qui a sa commission compte avec elle. **Le septième texte (D-074, point 3)** : une fenêtre peut compter sept textes d'une même commission, « seulement si le plafond de six bloque une des quatre grandes tensions ». Le septième texte porte une des quatre grandes tensions (D-074, point 5, arbitrage de l'équipe à ratifier ; la liste est dans le code, `GRANDES_TENSIONS` de `jeu/src/serveur/controles-textes.ts`, et dans `construire.py`, pas ici, puisque le porteur joue). Contenu le désigne par une confirmation, et seulement quand la commission ne peut pas revenir à six textes dans cette fenêtre, en remplaçant l'un de ses sept textes par celui d'une autre commission ou en le déplaçant dans le calendrier, sans laisser une grande tension sans son texte. La clé couvre les sept textes : s'ils changent, la désignation est redemandée (mode d'emploi : partie 10). Toujours bloquants : un huitième texte ; sept textes dont aucun ne porte une grande tension ; sept résolutions sans commission (lecture de Back-end, partie 10, à confirmer par Contenu) | D-060 (plafond signalé au porteur, à la place des quotas du §8) ; résolutions : arbitrage de l'équipe (octobre 2026) ; septième texte : D-074, point 3 (modifie D-064, pour ce seul cas) | bloquant, lot ; le septième texte, à confirmer ; à confirmer par Contenu |
| C26 | Chaque `vote.date` précède d'**au moins 14 jours** le jour où son texte est servi : son jour de jeu (premier jour plus rang) pour un texte du jour ; le premier jour pour un texte d'entrée ou de réserve ; sans premier jour, le jour de l'import, pour tous les textes. Exemple : avec un premier jour au 15 février 2027, le texte du jour de rang 40 est servi le 27 mars ; un vote du 13 mars passe, un vote du 14 mars est refusé. E11 tient : un texte du jour s'ouvre à 18h la veille de son jour de jeu, après son vote. La valeur est une constante du code (`DELAI_DU_VOTE_AU_SERVICE`, `jeu/src/serveur/controles-textes.ts`) : 14 jours ; 7 seulement si Contenu mesure, sur les votes de décembre, que les mises au point et le compte rendu définitif paraissent en moins de 7 jours, avec un second contrôle la veille du service ; jamais moins. Elle se change là, et cette ligne avec elle (un test vérifie qu'elles disent la même valeur) | E11 ; D-197, point 1 (les votes de 2027 ; avant : un vote antérieur au premier jour) ; D-196, point 8 ; Juridique, `docs/etape-6/rapports/sources-apres-jour-31-juridique.md`, partie 1 | bloquant, à l'import (la date du premier jour n'est connue que là) |
| C27 | L'âge des votes et l'Assemblée du vote. (1) Un vote antérieur à la première séance de l'Assemblée précédente, le 28 juin 2022, est refusé. (2) **L'Assemblée précédente**, la XVIe législature (du 28 juin 2022 à sa dissolution, le 9 juin 2024) : un texte dont `scrutin.legislature` vaut 16 (partie 3). Voté après le 9 juin 2024, il est refusé (« législature du scrutin ») ; sinon, il est à confirmer, texte par texte (endroit de la clé : `vote.date:assemblee-precedente`). La confirmation de Contenu atteste : le sort final vérifié (caducité, commission mixte paritaire, Conseil constitutionnel, abrogation), et la ligne du vote vraie à sa date ; les groupes sous leur nom à la date du vote (partie 4) ; aucun candidat déclaré auteur du texte ni porteur d'une raison ; les conditions de fidélité de D-181, point 2 ; aucun dossier servi aux essais, sauf un texte des essais repris pour un soir qui serait sinon vide (D-197, point 3) ; un vote dont l'issue n'est pas restée connue du grand public. Ce relevé remplace ceux de 18 et de 30 mois. (3) **L'Assemblée actuelle**, tout autre numéro : un vote antérieur à sa première séance, le 18 juillet 2024, est refusé ; l'âge se compte depuis le jour où le texte est servi (premier jour plus rang pour un texte du jour ; le premier jour pour un texte d'entrée ou de réserve) ; au-delà de 30 mois : à confirmer (D-074 dit « environ » ; couvrir-les-textes.md, C2, « parfois un peu plus ») ; arbitrage de l'équipe, à ratifier (D-080, point 1 ; endroit de la clé : `vote.date:30-mois`) ; un vote de plus de 18 mois avant son service est relevé, et le lot est refusé si ces votes dépassent un cinquième des textes de l'Assemblée actuelle (⌊n/5⌋ au plus, n comptant ses textes d'entrée, du jour et de réserve ; 13 sur 69 sans texte de l'Assemblée précédente, 11 si 10 des 69 en sont ; lot de lancement compris : 4 sur 22 ; les votes de plus de 30 mois comptent dans ce cinquième ; un tel texte n'a qu'un constat, celui de 30 mois, et la clé `vote.date` posée avant ne le couvre plus). Les textes de l'Assemblée précédente ne comptent ni parmi ces votes ni dans n. (4) **La cible d'un texte sur trois** (Game design) : plus de 9 textes de l'Assemblée précédente dans une fenêtre glissante de 28 textes du jour (un tiers du lot entier s'il est plus court), relevé en note, une note par suite de fenêtres en dépassement (`precedente:rang:R:textes:N:sur:28`, R étant le premier rang de la première fenêtre) ; la cible est dépassable plutôt que de laisser un soir vide, et chaque dépassement est dit au porteur en une ligne. Les textes d'entrée et de réserve n'y comptent pas | D-074, point 2 (modifie D-064, étend D-073, point 3 ; lecture : D-080) : « des textes de l'Assemblée actuelle jusqu'à environ deux ans et demi avant leur service, avec au plus un cinquième du lot voté il y a plus de 18 mois » ; modifié par D-197, point 2 : aussi des votes de l'Assemblée précédente ; conditions : D-196, point 10, et Juridique, `docs/etape-6/rapports/sources-apres-jour-31-juridique.md`, partie 2 | bloquant, à l'import, pour (1), les bornes de (2) et de (3) et le cinquième ; à confirmer pour chaque texte de l'Assemblée précédente, chaque vote de plus de 30 mois et chaque vote de plus de 18 mois ; note pour (4). Les bornes, le relevé de l'Assemblée précédente et la note tournent aussi sans premier jour |
| C28 | Chaque texte de réserve passe tous les contrôles d'un texte du jour | règle 20 | bloquant, lot |
| C29 | Les rôles : aucun texte d'entrée ne sert aussi de texte du jour | règle 15 (les textes d'entrée sont des archives, hors du calendrier) | bloquant, lot |

**D. À l'import, sur le serveur**

| # | Contrôle | Source | Sorte |
|---|---|---|---|
| C30 | Un texte déjà ouvert ne change qu'avec un `erratum` nouveau ; sinon l'import est refusé et le lot précédent reste. Un `repondu` ne redevient jamais une autre sorte. Avec `etiquette`, seuls `pole` et `sens` peuvent changer ; avec `revele`, seuls `auteur`, `vote` et les groupes ; avec `repondu`, rien n'est resservi | partie 5 ; règle 20 | bloquant |
| C31 | En ligne, un lot `provisoire` ou `exemple` est refusé | partie 2 | bloquant |
| C32 | L'ordre d'affichage des raisons, recalculé, est le même qu'au précédent import | partie 4 | bloquant |

## 8. Ce que les contrôles ne prouvent pas

Dit franchement : un programme vérifie la forme et les comptes, pas le sens. Restent humains, par la méthode des essais (`docs/etape-6/plan-version-test.md`, partie 2, « Note sur les textes », gardé pour mémoire depuis D-062 ; le plan de D-064 confirme que les textes sont écrits par les agents en session) :
- **la fidélité** du résumé et de chaque raison au texte et aux débats : vérification indépendante par un autre modèle, le plus capable (D-036) ;
- **le côté et le pôle** de chaque raison, et le sens du texte : annotation à l'aveugle ;
- **« une forme n'annonce jamais le vote »** pour les phrases fixes que le programme ne reconnaît pas (C21 ne voit que le premier mot du titre et l'objet du vote) ;
- **le critère du camp** (D-053, point 1) : il se mesure en bêta, auprès de volontaires hors du jeu, pas par un contrôle.

## 9. L'exemple

`exemple.json` contient deux textes inventés : un texte d'entrée et un texte du jour. Les groupes, la commission, les députés, les scrutins (législature 99) et les adresses sont inventés ; aucun ne décrit un vrai texte. Il passe le type `FichierTextes` (vérifié avec `tsc`) et les contrôles marqués « texte ». Il ne passe pas les contrôles du lot (C4, C19 et suivants) : c'est voulu, et c'est ce que dit `lot.exemple`.

## 10. Ce que ce format touche, et les points ouverts

- **Une décision suspendue pour le test, par un arbitrage de l'équipe** : le trio d'entrée commun à tous les cercles suspend `onboarding.md` et la règle 15 (trois textes fixés par cercle), D-065 point 2 (partie 3, C4) ; à rétablir pour la version publique.
- **Appliquées** : D-028, D-034, D-041, D-044 (point 3), D-053, D-062 (le lot du jeu entier), D-064 (« Tradition ou changement » à 3 pour 1, C23 ; le moteur la lit de même, `controleSens`, `EXCEPTIONS_SENS`), E2, E4, E5, E8, E9, E11, les règles 16 et 20, et le plafond par commission signalé avec D-060, avec son septième texte de D-074 (point 3, C25) ; D-197, points 1 et 2 (le délai de C26 ; l'Assemblée précédente en C15, C22 et C27).
- **Lectures proposées, à confirmer par Contenu** :
  - les nombres exacts du lot (C4) ;
  - l'égalité entre groupes appliquée au lot entier, plus court que douze semaines (C22) ;
  - l'équilibre des sens par fenêtre de huit semaines, et l'exception de D-064 lue comme « au moins un quart de sens 0 » (C23) ;
  - la répartition des tensions (C24) ;
  - le plafond par commission compté par fenêtre de 28 textes (C25).
- **Deux arbitrages de l'équipe**, au titre de D-062 point 5, écrits dans les contrôles :
  - une résolution peut n'avoir aucune commission saisie au fond : `commission` vaut alors `null`, pour elle seule (C1), et ces résolutions forment un groupe à part au plafond (C25). Pris en octobre 2026, avant le point 5 de D-062 ; reporté ici le 20 décembre 2026 ;
  - un amendement adopté peut faire tomber le texte entier le jour même : `suite: texte_tombe` lui est permis, avec l'étape `aucune` (C9). Relevé par Contenu, 20 décembre 2026. Il élargit une convention du second essai, pas une décision du porteur.
- **La phrase de cette suite, pour un amendement adopté, reste à fixer par UX.** Aujourd'hui le serveur écrit, sous « Texte adopté. » : « Le 12 mars 2025. C'était un amendement, une modification d'un texte en discussion. Avec lui, l'Assemblée a rejeté le texte entier. » La phrase de suite a été écrite pour un article rejeté (simulation-2.md, §7.10) ; après un amendement adopté, « Avec lui » se lit mal. Proposition de Back-end, à trancher par UX : « En l'adoptant, l'Assemblée a fait tomber le texte entier. »
- **Lectures de Back-end, à confirmer par Contenu**, faites en écrivant les contrôles, faute de source que l'équipe qui construit puisse lire (aussi en tête de `jeu/src/serveur/controles-textes.ts`) :
  - C9 : une motion est toujours `rejete`, avec l'étape `navette` ou `aucune`, comme un texte rejeté ; les autres combinaisons sont celles de simulation.md (§7.9) et de simulation-2.md (§7.10). *Lecture de Back-end, à confirmer par Contenu.*
  - C15 : sans copie de l'open data, un groupe est refusé s'il ressemble à un sigle (aucune minuscule, ou un sigle d'une liste écrite de mémoire par Back-end, qui n'est pas une liste officielle). Le contrôle ne vérifie pas que l'élu était membre de son groupe le jour du dépôt ou de la séance : cela reste aux outils de Contenu. *Lecture de Back-end, à confirmer par Contenu.*
  - C17 : les mots de valeur sont reconnus avec leurs pluriels et leurs féminins, pas leurs dérivés ; « État » avec sa majuscule seulement (« état » au sens de situation passe) ; « Assemblée nationale » passe, comme « Conseil d'État » et « États-Unis » (ajouté par Back-end à la liste fermée des noms propres). *Lecture de Back-end, à confirmer par Contenu.*
  - C18 : « France » et « français » sont relevés, comme les autres pays et nationalités de la liste fermée. *Lecture de Back-end, à confirmer par Contenu.*
  - C21 et C22 : un rejet de procédure n'entre dans aucun compte, comme en C19 et C20 ; C22 ne compte que la législature qui fournit le plus de raisons, les autres sont hors du compte et relevées en note. *Lecture de Back-end, à confirmer par Contenu.*
  - C15 et C22, l'Assemblée précédente (D-197, point 2) : le groupe d'une raison se cherche dans la législature du scrutin, puisque la raison est dite dans la séance du vote (D-181, point 2) ; celui de l'auteur, dans toute législature (le groupe du dépôt, E5). C22 laisse hors du compte les textes marqués de l'Assemblée précédente, quelle que soit la législature de leurs groupes, et non seulement les législatures minoritaires. *Lectures de Back-end, à confirmer par Contenu.*
  - C25, le septième texte (D-074, point 3) :
    - la liste des quatre grandes tensions (`GRANDES_TENSIONS`) est celle de la cible B1 de Game design (`outils/simuler-portrait.ts`), les quatre petites étant celles des valeurs rares (`docs/etape-6/couvrir-les-textes.md`, partie 2) ; aucune liste écrite par Contenu ne la donnait ;
    - « le plafond bloque une grande tension » ne se vérifie pas par programme (cela dépend du stock) : c'est ce que la confirmation de Contenu atteste, comme pour C27 (D-074, point 2) ;
    - le mode d'emploi : pour chaque groupe de sept, l'outil propose une clé par texte possible (motif « septième texte de la commission »), par exemple `C25:T40:1a2b3c4d:PO000101:septieme:9f8e7d6c`. Contenu en confirme une seule, et les autres disparaissent ; l'outil n'en refuse pas une seconde : Contenu n'en pose qu'une. Une désignation posée alors que la fenêtre ne compte que six textes est sans objet ;
    - la clé couvre les sept : son endroit porte l'identifiant de la commission, puis l'empreinte des sept textes de la commission dans la fenêtre (les huit premiers caractères du SHA-256 de leurs identifiants triés, joints par des virgules, « T04,T09,… »). Deux fenêtres qui comptent les mêmes sept partagent une clé. Si les sept changent, la désignation est redemandée, même pour le texte déjà désigné. Exemple : un texte est désigné parmi les sept des fenêtres 10 à 12 ; plus tard, un texte de la même commission arrive au rang 40 et fait, dans la fenêtre 13 (rangs 13 à 40), un autre groupe de sept avec le texte désigné : l'outil demande une nouvelle clé pour ce groupe ;
    - dans la première fenêtre, un texte d'entrée peut être désigné, puisqu'il compte avec elle ;
    - les résolutions sans commission n'ont pas cette exception : « par commission » est lu strictement.

    *Lectures de Back-end, à confirmer par Contenu.*
  - C26 : sans date du premier jour, aucun texte n'a de jour dans le calendrier ; le jour de l'import sert de jour du service à tous, le plus tôt où un texte d'entrée peut être servi. Un texte de réserve se compte depuis le premier jour, comme en C27 : un vote trop récent pour la réserve va à un texte du jour plus lointain. *Lecture de Back-end, à confirmer par Contenu.*
  - C27 : le cinquième des votes de plus de 18 mois se compte sur les seuls textes de l'Assemblée actuelle, au numérateur comme au dénominateur (D-197, point 2 : il « reste la règle de l'Assemblée actuelle ») ; un lot sans texte de l'Assemblée précédente garde le compte de D-080, point 4. L'autre lecture, n comptant tout le lot, laisserait chaque texte de 2022-2024 ouvrir de la place à des textes actuels plus anciens. Un texte de l'Assemblée précédente n'a pas de relevé de 30 mois : D-080, point 1 (« avant de confirmer un texte de plus de 31 mois, l'équipe revient vers le porteur ») est lu comme couvert, pour eux, par le oui du porteur à toute cette Assemblée (D-197, point 2). Un texte d'entrée ou de réserve n'a pas de jour dans le calendrier ; son âge se compte depuis le premier jour. Une réserve mise à la place d'un texte du jour (règle 20) prend son rang, et C27 la recompte à ce jour-là. Un texte d'entrée, lui, est servi à chaque joueur qui arrive, bien après le premier jour : il vieillit sans que C27 le voie. *Lecture de Back-end, à confirmer par Contenu.*
  - C29 : un texte d'entrée ne partage avec un texte du jour ni son identifiant, ni son scrutin, ni son titre. *Lecture de Back-end, à confirmer par Contenu.*
  - C30 :
    - un texte d'entrée compte comme ouvert dès qu'il est dans la base, puisqu'il peut être servi à tout moment (le défi, le relecteur d'Apple) ; un texte du jour, dès 18h la veille de son jour de jeu ;
    - avec `revele`, seuls l'auteur, le vote et les groupes des députés peuvent changer, pas le nom d'un député ;
    - avec `repondu`, tout peut changer, sauf l'identifiant, le rôle et le rang ;
    - un import qui porte un erratum `repondu` ou `etiquette` nouveau sur un texte déjà ouvert est refusé de 15h à 19h et le dimanche (règle 20) ;
    - aucun texte n'arrive sur un jour déjà ouvert, sauf au tout premier import, quand le calendrier est vide. Un jour déjà ouvert qui avait un texte le garde : l'import qui le change est refusé. Un jour déjà ouvert resté **vide** (le lot de lancement s'était épuisé avant son allongement, D-075) **reste vide** : le texte que le lot y met est rangé, jamais servi, et les jours suivants reçoivent les leurs ; le journal le dit au démarrage (« jours sautes », avec leur nombre). Exemple : le lot couvre jusqu'au 5 janvier et l'allongement n'arrive que le 7 à 10h ; les jours de jeu du 6 et du 7, déjà ouverts, restent vides ; le texte du 8 s'ouvre le 7 à 18h. Le jeu ne reste donc jamais bloqué ; mieux vaut pourtant allonger le lot à temps : le serveur prévient chaque jour dès qu'il reste moins de sept jours à servir (« jours bientot epuises ») ;
    - sans `PREMIER_JOUR`, l'import est refusé si la base a déjà un calendrier (il ne se reconstruit pas sans sa date).

    *Lectures de Back-end, à confirmer par Contenu.*
- **Une longueur à fixer** : 110 points de code par raison, à vérifier sur les captures d'iPhone SE de la phase 1 (UX, Front-end).
- **Les voix sous le vote** (E4) restent ouvertes ; le format ne les porte pas.
- **Ordre d'affichage des raisons** : tiré par empreinte (partie 4). C'est une précision du « tiré une fois par texte » du §8, sans changement de règle.
- **Les mots après « Entre »** (partie 6) suivent désormais E2 et `regles.md` (J9) ; `TENSIONS.sansArticle` remplace `TENSIONS.court` dans `contrat.ts`.
