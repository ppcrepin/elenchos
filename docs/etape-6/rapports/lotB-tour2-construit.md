*Recopié par l'orchestrateur, d'après le rapport du lot B du 24 décembre 2026. Travaux en cours, non relus.*

# Lot B, second tour : la fiche en pages mesurées, et les corrections de la revue

*Front-end, 24 décembre 2026. Branche `lot-b-ecrans`, sept commits après `ae0bfb3`. Rien n'est poussé.*

## En bref

- Les sept constats de la revue de code sont traités, chacun dans son commit. Le cas 3 de l'UX (le refus d'un compte d'organisation) a aussi le sien. Le cas 4 (« Les quatre raisons (suite) ») est dans le commit du constat 1.
- Plus aucune page de la fiche ne défile, même aux plafonds de longueur de C5 et avec un erratum, de 360 × 640 à l'iPhone 15. Aucune exception n'est à demander au porteur.
- Les nouveaux mots du compte d'organisation tiennent sur deux lignes. Le Compte ne défile plus sur l'iPhone SE, ni dans l'application ni dans Chrome.
- Tout passe : les deux vérifications de types, le contrôle, la fabrication, le garde-fou deux fois, et les 22 fichiers de tests du navigateur.
- **Migration : non.**
- Une base jetable a servi aux deux seuls tests du navigateur qui l'exigent (port 55113). Elle a été arrêtée, et son dossier effacé. Aucun processus ne reste.

## Les commits

| Commit | Ce qu'il fait |
|---|---|
| `a230202` | Constat 1 : la fiche se met en pages à la mesure ; « Les quatre raisons (suite) » (cas 4 de l'UX) |
| `14e005e` | Constat 2 : les tests de la fiche tiennent la marge (données de référence, cas de seuil, contre-épreuve) |
| `ee89738` | Constat 3 : `moi-entier` compte de nouveau les curseurs, page par page |
| `eb611d7` | Constat 4 : la main de VoiceOver reste sur la page après un redessin |
| `aa8ecb9` | Constat 5 : un écran caché ne se mesure pas |
| `412c5e6` | Constat 7 : la marge négative du Compte suit celle du corps (et le commentaire faux du constat 6) |
| `7043d59` | Cas 3 de l'UX : le refus d'un compte d'organisation sur deux lignes |

Le constat 6 corrige une phrase de mon premier rapport. La correction est plus bas, et le commentaire du code qui disait la même chose est corrigé dans `412c5e6`.

## Constat 1 : la fiche en pages mesurées

**Ce qui change.** La fiche n'a plus deux pages fixes. Elle se coupe selon ce que l'écran tient, comme le fait `droits-pages.js` (branche `lot-7-ecrans`). Je n'ai pas pu importer ce fichier : il n'est pas sur ma branche. J'ai repris sa règle.

- Les blocs gardent leur ordre. Aucun bloc n'est coupé.
- Il y a autant de pages qu'il en faut, avec « ‹ Retour » et « Suivant › ». Aucun mot nouveau sur ces gestes.
- Le scrutin (le geste principal) reste sur la dernière page seulement.
- Chaque page garde la marge de 24 px du garde-fou.
- Seul un bloc qui ne tient pas seul sur un écran défile.
- La coupe se refait quand la fenêtre change de taille, et quand les polices arrivent. La page montrée garde alors son premier bloc.
- Les plafonds de C5 restent tels quels.

**Le cas 4 de l'UX.** La page où commencent les raisons porte « Les quatre raisons ». Une page qui commence par la 2e, la 3e ou la 4e raison porte « Les quatre raisons (suite) », sous la clé nouvelle `REVELATION.fiche.quatreRaisonsSuite`. Une raison ne se sépare jamais de son député. Le test vérifie que l'étiquette est l'élément qui reçoit la main de VoiceOver, et qu'elle se lit « Les quatre raisons (suite) ».

**Le garde-fou.** Trois scènes nouvelles : la fiche aux plafonds de C5, avec erratum, en page 1, en page 2 et en dernière page. Elles tournent aux quatre tailles habituelles et en 360 × 640 (une taille ajoutée pour elles seules). Ce qui reste sous la marge, en px :

| Page | iPhone SE | Chrome 375 | iPhone 15 | Android 360 | 360 × 640 |
|---|---|---|---|---|---|
| Page 1 | 4 | 24 | 107 | 47 | 65 |
| Page 2 | 39 | 59 | 112 | 101 | 57 |
| Dernière page | 212 | 232 | 459 | 472 | 78 |

Toutes les pages tiennent. La plus juste garde 4 px de plus que la marge (page 1, iPhone SE).

## Constat 2 : les tests de la fiche tiennent la marge

- **Les données de référence** : un jeu de données aux longueurs du garde-fou, avec de vrais noms de groupes (« Libertés, Indépendants, Outre-mer et Territoires », « La France insoumise - Nouveau Front Populaire ») et un erratum.
- **Le jeu aux plafonds de C5**, mesuré aux six tailles du test.
- **Le cas de seuil** : 375 × 680. La fenêtre où ce cas a un sens va de 669 à 691 px de haut, en 375 de large. À 680, la fiche passe avec la marge de 24 px. Avec une marge de 0, la page prend un bloc de plus et ne garde qu'environ 11 px : le test échoue alors.
- **Contre-épreuves** :
  - la marge mise à 0 dans le code : 6 tests de la fiche sur 22 échouent (la revue n'en trouvait aucun) ;
  - l'ancienne fiche en deux pages, sous les tests nouveaux : 12 sur 22 échouent. Deux échecs portent sur le fond : 22 px de trop en 320 × 568, et une page qui avait encore 136 px de libre. Les dix autres viennent de ce que l'ancienne fiche ne marque pas ses blocs.

## Constat 3 : `moi-entier` compte de nouveau

- Sur l'iPhone 15, la page 1 de Moi montre exactement sept éléments : les quatre curseurs nets, « Encore flous », puis deux flous. Les deux derniers flous passent en page 2.
- Le test tourne ensuite toutes les pages. Il retrouve les huit curseurs, chacun une fois, dans l'ordre d'un écran assez haut pour les montrer ensemble (393 × 1400).
- Contre-épreuve : avec une marge de 0, le test échoue, car les huit curseurs tiennent alors en page 1.

## Constat 4 : la main de VoiceOver en page 2 après un redessin

- En page 2 et au-delà, la fiche n'a pas de titre. Un redessin (le réseau qui revient, par exemple) laissait la main de VoiceOver sur la page entière.
- Avant chaque dessin de la fiche, si la main était sur la première ligne d'une page, `memoire.focus = 'ligne'` la lui rend. Aucun titre n'est ajouté.
- Le test se place en page 2 en 375 × 667, puis déclenche l'événement « online ». La main doit être sur la nouvelle première ligne, avec le même texte. Sans la correction, il échoue : la main tombe sur la page entière.

## Constat 5 : un écran caché ne se mesure pas

- Un corps de hauteur nulle (l'écran caché) faisait lire « il manque 24 px ». La page se coupait alors pour rien : l'écran d'un proche, redessiné caché, tombait à une seule paire.
- `manqueDuCorps` rend maintenant `null` dans ce cas. Ses trois appelants (la fiche, l'écran d'un proche et ses listes, Moi) ne décident rien.
- Ils refont leur mesure dès que l'écran se remontre. Sans cela, Moi rechargé pendant qu'il était caché revenait avec ses huit curseurs sur une seule page, trop longue pour l'écran.
- Trois tests, un par écran. Chacun échoue sans la correction.

## Constat 6 : la phrase corrigée

Mon premier rapport disait : « une erreur sur deux ou trois lignes ne fait pas bouger l'écran ». C'était faux pour trois lignes. La phrase juste :

> Sur l'iPhone SE, une erreur de deux lignes dépasse le budget du Compte de 12 px, sans le faire défiler. Une erreur de trois lignes (l'ancien refus d'un compte d'organisation, 141 signes) le faisait défiler de 9 px. Avec les nouveaux mots (109 signes, deux lignes), il dépasse son budget de 12 px et ne défile plus.

Le raccourcissement des mots revenait à l'UX. C'est fait, et c'est le cas 3, plus bas.

## Constat 7 : la marge du Compte suit celle du corps

- La marge intérieure du corps devient une variable, `--corps-marge` (12 px). La marge négative du dernier geste du Compte en dépend : `calc(2px - var(--corps-marge))`.
- À 12 px, rien ne bouge : le garde-fou mesure les mêmes valeurs.
- Essayé à 8 px (la valeur du lot A) : chaque scène du Compte gagne 4 px, et aucune ne défile davantage.

**Conflit voulu avec le lot A, à la fusion.** Le lot A change la même ligne de `.corps` dans `style.css` (marge 12 → 8, écart 10 → 8). Il faut garder `var(--corps-marge)` dans la règle, et poser `--corps-marge: 8px`.

## Cas 3 de l'UX : le refus d'un compte d'organisation

Les mots de l'UX, acceptés par Juridique, sont en place :

- **Application** (`COMPTE.connexion.compteOrganisation`, 109 signes) : « Avec ce compte, ton employeur ou ton école pourrait voir que tu joues. Choisis un compte personnel, ou Apple. »
- **Chrome** (`WEB.connexion.compteOrganisation`, 112 signes) : « Avec ce compte, ton employeur ou ton école pourrait voir que tu joues. Choisis un compte personnel, comme Gmail. » Sur ma branche, la clé est bien à la ligne 75.

Mesures en 375 × 667. Un chiffre positif dit de combien l'écran dépasse son budget (la hauteur visible moins la marge de 24 px) ; un négatif, ce qui reste.

| Écran | Sans erreur | Ancien message | Nouveau message |
|---|---|---|---|
| Compte d'un invité, iPhone SE | −9 | +33, défile de 9 px (3 lignes) | **+12, ne défile pas** (2 lignes) |
| Compte d'un créateur, iPhone SE | −9 | +33, défile de 9 px | **+12, ne défile pas** |
| Compte d'un invité, Chrome | −79 | −37 (3 lignes) | **−58** (2 lignes) |
| Compte avec l'e-mail, iPhone SE | +41, défile de 17 px | +83, défile de 59 px | +62, défile de 38 px |
| Compte avec l'e-mail, Chrome | −29 | +13, ne défile pas | **−8** |

**Comment c'est mesuré.** Dans l'application, par le vrai chemin : Google répond « compte d'organisation ». Dans Chrome, le message est écrit dans la ligne d'erreur de l'écran, car le vrai retour de Google y passe par une redirection. Cette écriture est calibrée : sur chaque écran et dans chaque porte, elle donne au pixel près la même mesure que le vrai chemin de « Elenchos ne répond pas » (le réseau coupé).

**À signaler : le Compte avec l'e-mail allumé, sur l'iPhone SE.** Il défile déjà de 17 px sans aucune erreur. C'est un écart connu, que le garde-fou tolère (41 px), et qui reste depuis mon premier tour. Avec une erreur de deux lignes, il défile de 38 px. Ce n'était pas dans les constats de ce tour : je ne l'ai pas touché.

## Mesures seules : « Elenchos ne répond pas » et « Aucun compte Elenchos n'est lié »

Aucun mot changé. Question posée : tiennent-ils sans défiler en 375 × 667 ? **Oui, partout, sauf le Compte avec l'e-mail sur l'iPhone SE (voir ci-dessus).**

**« Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. »** (70 signes, deux lignes partout). Mesuré par le vrai chemin (la demande coupée), sauf l'adresse et le code, où le message est écrit dans la ligne.

| Écran | iPhone SE | Chrome 375 |
|---|---|---|
| Compte d'un invité | +12, ne défile pas | −58 |
| Compte d'un créateur | +12, ne défile pas | (application seule) |
| Compte avec l'e-mail | +62, défile de 38 px | −8 |
| Compte, l'adresse | −338 | −358 |
| Compte, le code | −166 | −186 |
| Retrouver ton compte | −316 | −388 |
| Retrouver ton compte, avec l'e-mail | −264 | −336 |
| Nommer le cercle | −343 | (application seule) |
| Inviter, depuis Nommer | −73 | (application seule) |
| Inviter, depuis « Inviter un proche » | −40 | −107 |
| L'écran d'un proche, page 1 | −20 : une paire passe à la page suivante (5 → 4) | −40 : 5 → 4 |
| L'écran d'un proche, dernière page | −72 | −92 |
| Titres des semaines passées, page 1 | −32 | −52 : une semaine passe à la page suivante (5 → 4) |
| Titres des semaines passées, dernière page | −97 | −224 |

- Sur l'écran d'un proche et sur les titres passés, le message apparaît quand une relecture échoue, la liste déjà affichée. La page rend alors une ligne à la suivante, et garde sa marge. C'est le constat 5 qui travaille.
- **Le Cercle lui-même n'a pas de ligne d'erreur.** Quand l'état du jeu ne se relit pas, le message vient dans le bandeau du réseau, en haut (deux lignes, 56 px). Le Cercle le tient : −200 sur l'iPhone SE, −220 dans Chrome ; seul, −245 et −265.

**« Aucun compte Elenchos n'est lié… »**, sur « Retrouver ton compte » (quatre lignes partout) :

| Porte | Message | Sans l'e-mail | Avec l'e-mail |
|---|---|---|---|
| Application, Apple (208 signes, vrai chemin) | avec « Créer mon cercle » dessous | −221 | −169 |
| Application, Google (209 signes, vrai chemin) | avec « Créer mon cercle » dessous | −221 | −169 |
| Chrome, Google (191 signes, écrit dans la ligne) | sans « Créer mon cercle » | −347 | −295 |

Large marge partout, même avec le bouton qui apparaît sous le message dans l'application.

## Les chiffres demandés au premier tour

**Marie sans tempérament** (Moi, huit curseurs forcés sur une page) :
- 393 × 759 : 48 px de reste au-delà de la marge. L'application garde les huit sur une page.
- 393 × 852, zones sûres de l'iPhone 15 : 56 px de reste.
- 375 × 647 : il manque 64 px. L'application montre 5 curseurs, puis 3.
- Avec le tempérament (une boîte de 72 px) : il manque 33 px en 393 × 759 (6 puis 2) et 145 px en 375 × 647 (4 puis 4).
- L'estimation de l'UX (environ 117 px manquants) ne se vérifie pas.

**« Ses surprises › » dans le corps** (`ae0bfb3`), Hugo avec deux distinctions :

| Taille | Page 1 | Page 2 |
|---|---|---|
| 375 × 647 | 5 paires, 63 px libres | 3 paires |
| 360 × 640 | 5 paires, 56 px libres | 3 paires |
| 375 × 667 | 6 paires, 31 px libres | 2 paires |
| 393 × 759 | 8 paires, 79 px libres | – |
| 393 × 852 | 8 paires, 172 px libres | – |
| 360 × 780 | 8 paires, 100 px libres | – |

L'ordre de lecture : la tête, les paires, « Ses surprises › », puis les gestes de page. L'estimation de l'UX (6 puis 2 sur le petit écran) ne vaut qu'en 375 × 667.

## Vérifications finales

- Types : les deux configurations passent.
- Contrôle : OK (code de sortie 0).
- Fabrication : OK, 179 sur 179.
- Garde-fou : 259 sur 259, deux fois.
- Les 22 fichiers de tests du navigateur passent. Ceux que ce tour touche : révélation 24, Moi en entier 19, l'écran d'un proche 20, Compte 16.
- **Un échec intermittent** : `entree`, une fois, sur l'attente de l'écran « rejoindre » après « Continuer ». Relancé trois fois : 25 sur 25 à chaque fois. Ce chemin ne passe par aucun fichier modifié dans ce tour.
- Les deux tests avec base (`bout-en-bout`, 2 ; `porte-web-serveur`, 6) passent contre la base jetable.
- La copie augmentée du garde-fou, gardée hors de la branche, passe 319 sur 319 avec le code de ce tour. Elle a 19 scènes de plus : 60b, 66, 66b, 67, 67b, 67c, 67d, 68, 68b, 71c, 71d, 74, 74b, 75, 75b, 76, 76b, 76c, 76d. Ses scènes de la fiche tournent les pages par « Suivant › » et passent avec la fiche nouvelle. Ses quatre scènes 76 sont à garder à l'intégration ; les trois scènes 77 de la branche couvrent les plafonds de C5.

## Pour l'UX et l'orchestrateur

- **« (suite) » est fait.** Selon la taille, la dernière page peut ne porter qu'une raison, sous « Les quatre raisons (suite) ».
- **Plus de deux pages, sans numéro de page.** Aux plafonds de C5, une fiche peut prendre trois pages ou plus. Rien ne dit « 2 sur 3 ». C'est voulu (aucun mot nouveau), mais c'est à regarder avec de vrais joueurs.
- **Deux documents portent encore l'ancienne phrase** du compte d'organisation : la fiche des mots (`docs/etape-6/mots-etape2.md`, l. 218) et le pas-à-pas du porteur (`docs/etape-6/pas-a-pas-etape1.md`, l. 448). Je ne les ai pas changés.
- **Un défaut plus ancien, non corrigé.** À l'ouverture de la fiche, la main de VoiceOver tombe sur la page entière, pas sur le titre. `ouvrirFiche` demande le titre, mais ce souhait est consommé par l'écran de chargement, qui n'a pas de titre. Ce défaut existait avant ce tour.

## Limites

- Tout est mesuré dans Chromium. Ni WebKit ni un vrai iPhone.
- VoiceOver n'est pas essayé en vrai : les tests lisent l'arbre d'accessibilité de Chromium. « Les quatre raisons (suite) » est vérifié tel qu'il est exposé, pas tel que VoiceOver le prononce.
- Dans Chrome, les messages qu'on ne peut pas provoquer sans Google sont écrits dans la ligne d'erreur. L'écriture est calibrée contre un vrai chemin sur chaque écran mesuré, mais ce n'est pas le vrai retour de Google.
- Je n'ai ouvert aucun dossier `a-ne-pas-ouvrir`, et lancé aucune recherche sous `jeu/textes/` ni sous `docs/essai/`. Mes recherches de l'ancienne phrase se sont limitées aux dossiers du code, des tests et à `docs/etape-6`.
