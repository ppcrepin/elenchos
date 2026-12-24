*Recopié par l'orchestrateur, d'après le rapport du lot A du 24 décembre 2026. Travaux en cours, non relus.*

> **Erratum de l'auteur, reçu après coup.** Tous les chiffres « reste » positifs de ce rapport, et ceux du premier tour, sont trop hauts de 8 px. La mesure ne retirait pas la marge intérieure du bas de la zone qui défile. Les chiffres négatifs, qui disent de combien un écran défile, sont justes. Chiffres corrigés (iPhone SE / 360 × 640) :
> - Deviner, le pire, réponse 1, une erreur affichée : **3 / 0 px libres** (au pixel près en 360 × 640) ;
> - Deviner, le pire, réponse 3 : **13 / 11 px** ;
> - la raison du défi, le pire : **7 / 0 px** ;
> - le pari du défi, le pire : **24 / 25 px** ; la raison de Répondre, le pire : **23 / 16 px** ;
> - l'attente, deux ou trois cercles de moins de trois, le plus chargé : **29 / 24 px** ; avec la nouvelle phrase de Chrome en 360 × 640 : **4 px** ;
> - l'attente, un seul cercle de moins de trois, le plus chargé : **10 / 5 px** ;
> - `injoignable` sur la carte du défi : **49 / 30 px** ; sur la révélation, le pire : **10 px** en SE, et elle défile toujours de 2 px en 360 × 640 ;
> - Chrome, au plus juste en 360 × 780 : **88 px**.
>
> La marge de 24 px n'est pas tenue dans les mêmes cas, avec un écart plus grand. S'y ajoutent la raison de Répondre, le pire, en 360 × 640 (16 px), et l'attente à plusieurs cercles en 360 × 640 avec la phrase de Chrome (4 px).

# Lot A, second tour : les dernières coupes

Trois commits, après `b02aabb`, sans réécriture :

| Commit | Sujet |
|---|---|
| `057dc63` | L'attente sans cercle de trois : une seule ligne « déjà joué », et le bas court avec plusieurs cercles (cas 1 de `quatre-derniers-defilements-ux.md`) |
| `06dc000` | « Pas encore envoyé » et « Trop de demandes » sur une ligne ; une seconde phrase quand le renvoi a échoué (cas 2) |
| `6ebaec2` | Dans Chrome, la phrase du message de 18h ne nomme plus Chrome (correction transmise en cours de tour) |

Aucun fichier partagé n'est touché (`routes/index.ts`, `routes.ts`, `CONTRAT.md`, `DECISIONS-TECHNIQUES.md`, `harnais.ts`). Aucune migration. Le serveur est touché dans `057dc63` (un champ de plus dans En attendant).

**En une phrase.** Les deux coupes de l'attente tiennent partout sauf avec trois pseudos de 24 caractères et tout le reste ; les phrases du réseau tiennent sur une ligne partout, mais la marge de 24 px n'est pas tenue dans les trois cas les plus chargés ; le vrai hors-ligne fait défiler plusieurs écrans chargés ; `injoignable` ne tient jamais sur une ligne ; la nouvelle phrase de Chrome passe sur deux lignes en 360 de large et fait défiler trois états d'attente en 360 × 640.

## 1. Les mots changés, mot pour mot

| Clé | Avant | Après |
|---|---|---|
| `COMMUN.reseau.pasEnvoye` | « Pas encore envoyé : pas de connexion. Garde Elenchos ouvert, ça partira dès que le réseau revient. » | « Pas encore envoyé. Garde Elenchos ouvert : il réessaie. » |
| `COMMUN.reseau.pasEnvoyeReessaie` (nouvelle) | — | « Pas encore envoyé. Réessaie quand le réseau revient. » |
| `COMMUN.erreurs.tropDeDemandes` | « Elenchos reçoit trop de demandes pour l'instant. Réessaie dans un quart d'heure. » | « Trop de demandes. Réessaie dans un quart d'heure. » |
| `message.explication`, dans Chrome (`web/textes-web.js`) | « Pas de relance. Chrome va te demander ton accord. » | « Pas de relance. Ton téléphone va te demander ton accord. » |

Aucun autre mot n'est écrit. L'attente n'utilise plus `R.attente.parCercle` quand aucun cercle n'a trois membres (la clé reste, pour l'attente avec des cercles de trois ou plus). `refuse` et `rienAffiche`, dans Chrome, ne sont pas touchées.

## 2. L'attente, avec plusieurs cercles de moins de trois (`057dc63`)

**Ce qui change.** Quand aucun cercle n'a trois membres (le bandeau « cercle incomplet ») :
- a) une seule ligne « déjà joué » : les ronds côte à côte (cinq au plus), puis une seule phrase, sans nom de cercle, par exemple « Thomas, Léa et Zoé ont déjà joué. » ;
- b) avec plusieurs cercles, le bas ne dit que « Il faut trois joueurs pour deviner. », puis « Inviter un proche ». Avec un seul cercle, la raison d'inviter reste. Un cercle qui dort garde la phrase seule, comme au premier tour.

**Le nombre de cercles vient du serveur.** Le repère de la journée ne peut pas le dire : un cercle endormi n'y figure pas, et ici tous dorment. J'ai ajouté à En attendant un champ optionnel, `nombreDeCercles` (ses cercles, endormis compris), calculé dans la même requête que `moinsDeTrois`. Sans lui (un serveur plus ancien), la raison reste, comme avant. Le repli est testé.

**Un même proche dans deux cercles : l'écran ne le reconnaît pas vraiment, il reconnaît son pseudo.**
- L'identifiant d'un visage est celui du membre, et il change de cercle en cercle (P-01). L'écran ne peut donc pas savoir que deux visages sont la même personne.
- Le pseudo, lui, est celui du compte : le même dans tous ses cercles. L'écran nomme donc un même pseudo une seule fois, avec un seul rond (le premier rencontré ; le rond change aussi d'un cercle à l'autre).
- La limite : un pseudo n'est unique que dans un cercle (E7). Deux personnes différentes, homonymes, chacune dans un de mes cercles, seraient nommées une fois. La phrase reste vraie (« Léa a déjà joué »), mais un rond manque. Un serveur pourrait faire mieux (il connaît les comptes) ; ce n'est pas fait, le contrat ne le permet pas sans un champ nouveau.

**Mesures.** Reste sous le contenu, en pixels (négatif : l'écran défile de tant). Clair et sombre donnent les mêmes chiffres partout. « Le plus chargé » ajoute le vote de ce soir, « Revoir la révélation », un défi à finir et le message à demander. La phrase du jour est celle de 93 signes des tests.

| État | 375 × 667 | 360 × 640 | 360 × 780 |
|---|---|---|---|
| Un seul cercle (témoin : la raison reste) | 114 | 84 | 204 |
| Un seul cercle, le plus chargé | 18 | 13 | 133 |
| Deux cercles | 133 | 103 | 223 |
| Deux cercles, le plus chargé | 37 | 32 | 152 |
| Trois cercles | 133 | 103 | 223 |
| Trois cercles, le plus chargé | 37 | 32 | 152 |
| Trois pseudos de 24 caractères | 97 | 67 | 186 |
| Trois pseudos de 24 caractères, le plus chargé | **−8** | **−13** | 115 |
| Un cercle qui dort et un cercle de deux | 133 | 103 | 223 |
| Le même, le plus chargé | 37 | 32 | 152 |
| Le même, personne n'a joué | 165 | 135 | 257 |
| Léa dans deux cercles (nommée une fois) | 133 | 103 | 223 |

Ces chiffres ont été pris avant la nouvelle phrase de Chrome ; en 360 × 640 et 360 × 780, elle en retire 20 (partie 6).

- Avant ce tour, le cas le plus chargé à deux cercles défilait de 22 px sur l'iPhone SE, et de 54 px à trois cercles. Il reste maintenant 37 px. Avec un serveur sans le champ, la ligne fusionnée seule laisse 18 px.
- UX attendait 30 px à deux et trois cercles, et 14 px avec de longs pseudos. Avec trois pseudos de 24 caractères, la phrase ne prend pas deux lignes mais trois (63 px) : les ronds occupent 96 px de la largeur. Le cas le plus chargé défile alors de 8 px sur l'iPhone SE et de 13 px en 360 × 640. Je ne l'ai pas corrigé : il faudrait une règle de plus (par exemple « Marie-Charlotte Dupontel et 2 autres ont déjà joué. » au-delà d'une longueur), qui est à UX. Le cas est très rare : trois cercles de moins de trois, chacun avec un proche au pseudo de 24 caractères qui a joué, et tout le reste le même jour.

**Tests.** `aujourdhui-attente.test.ts`, un nouveau groupe : trois formats (375 × 667, 360 × 640, 360 × 780) × deux thèmes, cinq cas chacun (deux cercles ; trois cercles, le plus chargé ; un cercle qui dort et un de deux, le plus chargé ; Léa dans deux cercles ; personne n'a joué). Chaque cas vérifie les ronds, la phrase, le bas, l'absence de nom de cercle, le pli et le vérificateur d'écran. Un dernier test : un seul cercle, ou un serveur sans le champ, gardent la raison. Socle `repondre.test.ts` : le champ (2 pour Hugo, 1 pour Marie et pour Zoé).

## 3. L'erreur du réseau sur une ligne (`06dc000`)

**Ce qui change.**
- Les deux phrases raccourcies (partie 1).
- La seconde phrase, « Pas encore envoyé. Réessaie quand le réseau revient. », vient quand l'unique renvoi automatique a échoué aussi et que le bouton se touche de nouveau : « Valider » dans Répondre, le bouton du défi. Dans le défi, elle vient aussi quand un autre geste occupait le module au moment du renvoi : le renvoi n'a pas lieu, et le bouton se touche de nouveau.
- **Deviner, une correction que le brief ne nommait pas.** Après l'échec du renvoi, Deviner restait figé : ses gestes ne se touchaient plus, jusqu'à un redémarrage de l'application, sous une ligne qui promettait un renvoi déjà passé. Le bouton ne « redevenait » donc jamais actif. Je l'ai aligné sur Répondre et le défi : après l'échec du renvoi, les gestes se touchent de nouveau, sous la seconde phrase. Le geste non parti n'est pas rejoué : le joueur le refait (l'écran montre l'état du serveur, sans ce geste). Si ce changement n'est pas voulu, il tient dans une ligne de `deviner.js` (et sa contre-épreuve le montre).

**Mesures des quatre états.** Les trois phrases courtes tiennent sur une ligne partout, aux quatre tailles (375 × 667, 360 × 640, 360 × 780, 393 × 852), clair et sombre. Elles prennent la ligne que l'avis garde déjà vide (D-115 point 10) : l'écran ne bouge pas. Reste sous le contenu, une erreur affichée :

| État | 375 × 667 | 360 × 640 | 360 × 780 | 393 × 852 |
|---|---|---|---|---|
| Deviner, le pire, réponse 1 | 11 | 8 | 132 | 119 |
| Deviner, le pire, réponse 3 | 21 | 19 | 144 | 131 |
| La raison du défi, le pire, invité | 15 | 8 | 114 | 179 |
| La raison du défi, le pire, créateur | 15 | 8 | 114 | 179 |

- **Rien ne défile, mais la marge de 24 px n'est pas tenue** dans ces trois états, sur l'iPhone SE et en 360 × 640 : il manque 13 et 16 px à la réponse 1, 3 et 5 px à la réponse 3, 9 et 16 px à la raison du défi. Elle tient en 360 × 780 et 393 × 852.
- UX estimait 3, 13 et 7 px de reste ; il en reste 8 de plus chaque fois.
- Ailleurs, au plus juste : le pari du défi, le pire, 32 et 33 px ; la raison de Répondre, le pire, 31 et 24 px. Tous les autres écrans gardent plus de 40 px.

**Tests.** `repondre.test.ts` : la phrase de la ligne 495, et un test nouveau, le renvoi qui échoue (la seconde phrase, plus de « il réessaie », le choix figé, « Valider » actif, un troisième envoi qui passe). Le même test pour Deviner (`deviner.test.ts` : figé avant le renvoi, actif après, le troisième envoi pose le visage) et pour le défi (`entree.test.ts`, qui accepte maintenant un nombre d'envois coupés). Le cas « un autre geste occupait le module » n'a pas de test : je ne sais pas le provoquer sans toucher au minuteur.

**Les lignes proposées, pour qui tient les fichiers partagés.** Je n'ai écrit ni `CONTRAT.md` ni `docs/etape-6/contenu-test.md`.
- `CONTRAT.md`, partie 11, N18, troisième tiret (l. 889), remplacé par :
  > - un geste n'est pas parti (sous le bouton ; le choix reste affiché et ne peut plus changer jusqu'à l'unique renvoi automatique) : « Pas encore envoyé. Garde Elenchos ouvert : il réessaie. » ; si le renvoi échoue aussi, le bouton se touche de nouveau : « Pas encore envoyé. Réessaie quand le réseau revient. » ;
- `docs/etape-6/contenu-test.md`, l. 299, la même phrase : « Pas encore envoyé. Garde Elenchos ouvert : il réessaie. », puis, si le renvoi échoue aussi : « Pas encore envoyé. Réessaie quand le réseau revient. ».
- `CONTRAT.md` l. 660 (`trop_de_demandes`) renvoie aux mots d'UX sans les citer : rien à changer.
- Selon UX, P-41 (règle 4 de Juridique) est touché dans sa lettre : à faire relire par Juridique.

## 4. Le vrai hors-ligne : le bandeau du réseau et « Pas encore envoyé » ensemble (mesure seule)

L'événement `offline` est déclenché sur le premier écran ; le bandeau est reposé sur chaque écran où l'état relu l'avait retiré (après la carte du défi). Le bandeau mesure 37 px partout, sur une ligne. « Pas encore envoyé » ne change rien de plus (sa ligne est déjà gardée). Reste sous le contenu, bandeau affiché :

| Écran | 375 × 667 | 360 × 640 | 360 × 780 | 393 × 852 |
|---|---|---|---|---|
| Répondre, texte ordinaire : texte / avis / raison | 186 / 66 / 94 | 166 / 61 / 87 | 240 / 191 / 211 | 270 / 178 / 198 |
| Répondre, le texte le plus long, seul (« Revoir » et défi) : texte / raison | 45 / **−13** | 23 / **−20** | 123 / 100 | 127 / 165 |
| Répondre, le plus chargé (moins de trois, arrivée, « Revoir », défi) : texte | **−25** | **−47** | 57 | 61 |
| Répondre, « Rien à deviner aujourd'hui », « Revoir », défi : texte | 20 | **−11** | 95 | 100 |
| Deviner ordinaire, réponses 1 / 2 / 3 | 65 / 110 / 33 | 62 / 108 / 31 | 186 / 233 / 156 | 173 / 220 / 143 |
| Deviner, le pire, réponses 1 / 2 / 3 | **−34** / 19 / **−23** | **−37** / 17 / **−25** | 95 / 142 / 108 | 82 / 129 / 95 |
| Défi ordinaire : texte / avis / carte / raison / pari / révélation | 210 / 126 / 40 / 76 / 28 / 45 | 186 / 119 / 22 / 49 / 29 / 33 | 150 au moins | 148 au moins |
| Défi, le pire, invité : raison / pari / révélation | **−30** / **−13** / **−6** | **−37** / **−12** / **−18** | 77 / 128 / 112 | 142 / 148 / 142 |
| Défi, le pire, créateur : raison | **−30** | **−37** | 77 | 142 |
| Défi, la réponse reprise, le pire | **−2** | **−26** | 104 | 128 |

- L'estimation d'UX est juste : la réponse 1 de Deviner, le pire, défile de 34 px sur l'iPhone SE (37 en 360 × 640).
- En 360 × 780 et 393 × 852, rien ne défile.
- L'attente, bandeau affiché (les 28 états des deux tours qui n'attendent pas un toucher ; nouvelle phrase de Chrome comprise) :

| État d'attente | 375 × 667 | 360 × 640 | 360 × 780 |
|---|---|---|---|
| Des cartes ce soir, le message à demander | 160 | 138 | 257 |
| Le plus chargé avec des cercles de trois (deux cercles, six noms, « Revoir », défi, message) | 44 | 19 | 138 |
| Un cercle de moins de trois, le message à demander | 77 | 28 | 147 |
| Le même, avec le vote, « Revoir », un défi | **−27** | **−52** | 76 |
| Deux cercles de moins de trois, « Revoir », sans défi | 31 | **−2** | 128 |
| Deux ou trois cercles de moins de trois, le plus chargé (ou un qui dort et un de deux) | **−7** | **−32** | 96 |
| Trois pseudos de 24 caractères, le plus chargé | **−44** | **−69** | 60 |

  En 360 × 780, aucune attente ne défile, bandeau affiché.

C'est un choix de mise en page (le bandeau pousse l'écran vers le bas), pour le Front-end et la Direction artistique, comme UX le dit. Je n'ai rien changé.

## 5. `COMMUN.reseau.injoignable` dans la ligne d'erreur du défi (mesure seule)

**Non : elle ne tient jamais sur une ligne.** Elle prend deux lignes en 375, en 360, et même en 393 de large (21 px de plus qu'une ligne).

Où elle peut venir dans le défi (lu dans `entree.js`) : sur la carte d'accord (l'accord ou la carte ne partent pas) et sur la révélation (le texte suivant ou le bilan ne se chargent pas). Sur la raison et le pari, un envoi sans réponse donne « Pas encore envoyé », pas elle. Reste, deux lignes affichées :

| Écran | 375 × 667 | 360 × 640 | 360 × 780 | 393 × 852 |
|---|---|---|---|---|
| La carte d'accord | 57 | 38 | 166 | 200 |
| La révélation, ordinaire | 61 | 49 | 171 | 181 |
| La révélation, le pire (invitant de 13 signes, raisons de 110, auteur et raison longs) | 18 | **−2** | 128 | 158 |

Si elle venait sur la raison du défi, le pire, elle ferait défiler de 14 px (375 × 667) et 21 px (360 × 640). Je n'ai pas vérifié ce que l'écran montre exactement après l'échec du chargement du texte suivant : la mesure est celle de l'écran de la révélation, la phrase posée dans sa ligne d'avis.

## 6. La phrase de Chrome (`6ebaec2`)

« Pas de relance. Ton téléphone va te demander ton accord. » mesure 298,8 px. La place est de 296 px en 360 de large : elle passe sur deux lignes (20 px de plus). L'ancienne phrase mesurait 265 px, sur une ligne. Mesuré sur les 30 états d'attente des deux tours, clair et sombre :

| | 360 × 640 | 360 × 780 |
|---|---|---|
| États où rien ne défile | 26 sur 30 | 30 sur 30 |
| Au plus juste, sans défiler | 12 px (deux ou trois cercles, le plus chargé) | 96 px (trois pseudos de 24, le plus chargé) |
| Défile | un seul cercle de moins de trois, avec le vote, « Revoir », un défi et le message : **15 px** (13 px de reste avant ; trois états des tests décrivent cette situation) ; trois pseudos de 24 caractères, le plus chargé : **33 px** (il défilait déjà de 13 px) | rien |

**Je ne peux donc pas confirmer que rien ne défile en 360 × 640.** En 360 × 780, rien ne défile.

Il manque 2,8 px pour que la phrase tienne sur une ligne. Deux coupes possibles, qui sont des choix de Direction artistique, et que je n'ai pas faites :
- en dessous de 370 px de large, ramener la marge intérieure de la carte du soir de 16 à 14 px de chaque côté (la phrase tiendrait avec 1,2 px d'avance) ;
- ou une phrase plus courte, à UX : par exemple sans « Pas de relance. » qui n'est pas en cause (je ne propose aucun mot).

Sur l'iPhone, rien ne change : la phrase de l'application (« Ton iPhone… ») n'est pas touchée.

**Tests.** `porte-web.test.ts` (l. 326) et `porte-web-serveur.test.ts` (l. 243) : la phrase. Le test du « d'un bloc » de 360 × 780 et le nouveau groupe de 360 × 640 tournent avec elle et passent : leurs états ne sont pas les trois qui défilent.

## 7. Les contre-épreuves

Chacune défait une partie du changement, fait tourner les tests visés, puis rend le fichier.

| Contre-épreuve | Résultat |
|---|---|
| c61 : une ligne par cercle (la fusion défaite) | 6 tests sur 7 échouent |
| c62 : le même pseudo nommé deux fois | 6 sur 7 échouent (le cas de Léa) |
| c63 : la raison reste avec plusieurs cercles | 6 sur 7 échouent |
| c64 : sans le champ, traité comme plusieurs cercles | 1 sur 7 échoue (le repli) |
| c65 : le serveur ne compte que les cercles de trois | 1 sur 2 échoue (Zoé, socle) |
| c66, c67, c68 : Répondre, le défi, Deviner disent encore « il réessaie » après l'échec du renvoi | 1 sur 2 échoue, chaque fois le test nouveau |
| c69 : Deviner reste figé après l'échec du renvoi | 1 sur 2 échoue |
| c70 : Deviner jamais figé | 1 sur 2 échoue |
| c71 : l'ancienne phrase « Pas encore envoyé : pas de connexion… » | 4 sur 6 échouent (les deux qui passent ne cherchent que « Pas encore envoyé ») |
| c72 : Chrome nommé de nouveau | 4 sur 4 échouent |

## 8. Les vérifications finales

Sur `6ebaec2`, base inventée au port 55108 :

| Vérification | Résultat |
|---|---|
| tsc, les deux configurations | 0 erreur |
| `npm run -s controle` | code 0, « Contrôle : OK » |
| `npm run -s build` | 179 sur 179 |
| Suite navigateur entière | 363 sur 363 (le test instable du joueur inscrit a passé) |
| Socle entier | 655 sur 655 |

## 9. Limites

- Chromium seulement : aucun vrai iPhone, aucun vrai Android, aucun WebKit. 360 × 640 est pris comme fenêtre de Chrome, sans ses barres.
- Les mesures du hors-ligne déclenchent l'événement `offline` sans couper vraiment le réseau ; le bandeau et la ligne sont ceux de l'application, mais l'ordre des événements d'un vrai téléphone n'est pas reproduit.
- La reconnaissance d'un même proche repose sur son pseudo (partie 2).
- Le cas du défi où un autre geste occupe le module au moment du renvoi n'a pas de test (partie 3).
- La revue de code a lu les 13 premiers commits ; ces trois-là ne sont pas encore revus.
- Les phrases du jour mesurées font 93 signes ; la plus longue en fait 100 (constat 5 de la revue, au troisième tour).
