<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Les écrans qui défilent : audit et remèdes

*UX, puis Front-end. Mesures prises le 23 décembre au soir sur une copie de `cf7558c`, dans le Chromium déjà installé. La copie est supprimée. Rien n'a été commité ni poussé. Je n'ai ouvert aucun dossier `a-ne-pas-ouvrir`. Votre message sur D-112 est intégré : la règle stricte (aucun écran ne défile, y compris en 375 × 667) remplace « où le défilement est acceptable ». Les exceptions sont nommées en partie 3.7.*

## 1. Ce qu'il faut retenir

- **Le bouton principal n'est jamais caché.** Il est dans la zone fixe du bas. C'est le corps de l'écran qui déborde, et ce qu'il cache, ce sont les choix à faire : les cinq positions, « Aucune de ces raisons », les visages des cartes 2 et 3. Pire cas mesuré : 1.12 sur iPhone SE. On y voit « Ton avis ? », aucune position, et un « Suivant » grisé.
- **Les écrans de la journée débordent sur toutes les tailles, pas seulement sur le SE** : Deviner, Répondre, la raison, et En attendant quand le cercle est incomplet. Par exemple, sur l'iPhone 15 :
  - Deviner déborde de 52 à 147 px ;
  - Répondre, de 21 à 117 px ;
  - En attendant, cercle incomplet avec le bloc du message, de 96 px.
- **L'état le plus courant est le plus chargé.** La ligne « Revoir la révélation › » (ou « Finir ») reste en haut de Deviner, de Répondre et d'En attendant jusqu'au 18h suivant (`aujourdhui.js`, l. 169 à 173). Elle ajoute 52 px chaque soir et chaque matin à un joueur qui a vu la révélation. Avec elle, Deviner déborde de 147 px sur l'iPhone 15. C'est très probablement ce que le porteur a senti.
- **Tout tient déjà** : l'accord, le pari, la révélation du défi, le bilan, l'annonce, Inviter, Le Cercle, Moi, les étapes de la révélation sauf le vote à deux cercles, et la page Chrome N2.
- **CSS seul et quelques mots suffisent pour l'iPhone 15 et l'Android 360 × 780** (mesuré). Il reste de 12 à 16 px dans un seul cas : 1.12 et 5.12 avec un texte long.
- **Sur l'iPhone SE, Répondre, le défi et Deviner ne peuvent pas tenir d'un bloc** avec un texte long, même tout resserré. Le texte et les cinq rangées de 44 px demandent à eux seuls plus que les 519 px disponibles. D-112 point 2 prévoit ce cas : répartir sur deux écrans qu'on tourne, seulement quand ça ne tient pas. Les budgets calculés tiennent tous (partie 3.4).

## 2. Le tableau : l'état actuel

Lecture d'une case :
- « contenu/visible » est la hauteur, en px, de la zone qui défile ;
- « **+n** » est ce qui passe sous le pli ; « tient » veut dire sans défilement.

Les trois tailles :
- **iPhone SE** : 375 × 667, barre d'état de 20 ;
- **iPhone 15** : 393 × 852, zones sûres de 59 en haut et 34 en bas ;
- **Android** : 360 × 780, fenêtre de Chrome, version `jeu/web/`.

Les textes sont inventés, à la longueur maximale du format :
- un titre de 52 signes ;
- des lignes de 85 à 87 signes ;
- des raisons de 67 à 72 signes.

« Court » veut dire un titre de 40 signes et des lignes plus brèves. Le tiret marque un écran propre à l'iPhone.

| # | Écran | État | iPhone SE 375×667 | iPhone 15 393×852 | Android 360×780 | Bouton principal | Caché sous le pli (le plus petit écran mesuré) |
|---|---|---|---|---|---|---|---|
| 01 | Défi · texte (1.2) | texte 1, avant de choisir (court) | 663/583, **+80** | 703/703, tient | 716/716, tient | visible | Très favorable |
| 01 | Défi · texte (1.2) | texte 1, avant de choisir (long) | 709/583, **+126** | 703/703, tient | 726/716, **+10** | visible | Favorable, Très favorable |
| 02 | Défi · carte d'accord (1.3) | au premier toucher | 531/531, tient | 651/651, tient | 664/664, tient | visible | |
| 03 | Défi · « Qui, durée, droits » (N6) | la feuille ouverte (mesure de la feuille) | 7021/541, **+6480** | 6720/678, **+6042** | 7551/637, **+6914** | visible (sous la feuille) | presque tout le texte |
| 04 | Défi · raison (1.4) | texte 1 (court) | 554/554, tient | 674/674, tient | 687/687, tient | visible | |
| 04 | Défi · raison (1.4) | texte 1 (long) | 597/554, **+43** | 674/674, tient | 687/687, tient | visible | Aucune de ces raisons |
| 05 | Défi · « Et Thomas ? » (1.5) | avant le pari | 554/554, tient | 674/674, tient | 687/687, tient | visible | |
| 06 | Défi · révélation (1.6) | pari juste, texte 1 | 554/554, tient | 674/674, tient | 687/687, tient | visible | |
| 07 | Défi · révélation (1.6) | pari faux, « Ça alors ! », texte 2 | 554/554, tient | 674/674, tient | 687/687, tient | visible | |
| 08 | Défi · bilan (1.7) | 2 sur 3 | 554/554, tient | 674/674, tient | 687/687, tient | visible | |
| 09 | Défi du créateur (N16) | texte 1 | 729/583, **+146** | 703/703, tient | — | visible | Neutre, Favorable, Très favorable |
| 10 | Défi du créateur (N16) | après le texte 1, sans pari | 554/554, tient | 674/674, tient | — | visible | |
| 11 | Défi du créateur (N16) | bilan | 554/554, tient | 674/674, tient | — | visible | |
| 12 | Compte (1.8) | invité, après le bilan | 654/647, **+7** | 793/793, tient | 780/780, tient | visible | (« Effacer mes réponses ») |
| 13 | Compte (1.8) | créateur, après le bilan | 654/647, **+7** | 793/793, tient | — | visible | |
| 14 | Nommer le cercle (5.1) | premier cercle | 583/583, tient | 703/703, tient | — | visible | |
| 15 | Accueil (N1) | sans session | 449/449, tient | 569/569, tient | 666/666, tient | visible | |
| 16 | Retrouver ton compte | après « J'ai déjà un compte » | 647/647, tient | 793/793, tient | 780/780, tient | visible | |
| 20 | Répondre · position (2.3) | cercle lancé, Deviner fait (court) | 626/519, **+107** | 639/639, tient | 669/652, **+17** | visible | Favorable, Très favorable |
| 20 | Répondre · position (2.3) | cercle lancé, Deviner fait (long) | 698/519, **+179** | 679/639, **+40** | 715/652, **+63** | visible | Défavorable, Neutre, Favorable, Très favorable |
| 21 | Répondre · position (1.12) | créateur seul (court) | 704/519, **+185** | 684/639, **+45** | 747/652, **+95** | visible | Défavorable, Neutre, Favorable, Très favorable |
| 21 | Répondre · position (1.12) | créateur seul (long) | 776/519, **+257** | 756/639, **+117** | 793/652, **+141** | visible | les cinq positions |
| 22 | Répondre · position (5.12) | personne n'a répondu hier (long) | 755/519, **+236** | 735/639, **+96** | 772/652, **+120** | visible | les cinq positions |
| 23 | Répondre · position (2.3) | avec « Finir la révélation › » (long) | 752/519, **+233** | 733/639, **+94** | 769/652, **+117** | visible | les cinq positions |
| 23b | Répondre · position (2.3) | avec « Revoir la révélation › » (court) | 680/519, **+161** | 660/639, **+21** | 723/652, **+71** | visible | Neutre, Favorable, Très favorable |
| 24 | Répondre · raison (2.4) | après « Suivant » (court) | 561/490, **+71** | 610/610, tient | 623/623, tient | visible | Aucune de ces raisons |
| 24 | Répondre · raison (2.4) | après « Suivant » (long) | 626/490, **+136** | 626/610, **+16** | 626/623, **+3** | visible | la 4e raison, Aucune de ces raisons |
| 25 | En attendant 18h (2.5) | cercle lancé, bloc du message à demander | 656/583, **+73** | 703/703, tient | 716/716, tient | aucun | **Recevoir le message de 18h** |
| 26 | En attendant 18h (2.5) | cercle lancé, message déjà accordé | 583/583, tient | 703/703, tient | 716/716, tient | aucun | |
| 27 | En attendant 18h (1.13) | créateur seul, bloc du message à demander | 759/519, **+240** | 735/639, **+96** | 759/652, **+107** | visible | **Recevoir le message de 18h** (sur les trois tailles) |
| 28 | En attendant 18h (1.13) | créateur seul, message déjà accordé | 547/519, **+28** | 639/639, tient | 652/652, tient | visible | |
| 29 | En attendant 18h (2.5) | deux cercles, message accordé | 583/583, tient | 703/703, tient | 716/716, tient | aucun | |
| 29b | En attendant 18h (2.5) | cercle lancé, « Revoir la révélation › » | 583/583, tient | 703/703, tient | 716/716, tient | aucun | |
| 30 | Deviner (2.1) | trois cartes, rien de posé (court) | 634/462, **+172** | 634/582, **+52** | 634/595, **+39** | visible | visages et « Passer » des cartes 2 et 3 |
| 30 | Deviner (2.1) | trois cartes, rien de posé (long) | 675/462, **+213** | 675/582, **+93** | 694/595, **+99** | visible | idem |
| 31 | Deviner (2.1) | trois visages posés, « Devine aussi pourquoi » (long) | 727/462, **+265** | 727/582, **+145** | 746/595, **+151** | visible | « Devine aussi pourquoi », carte 3 |
| 32 | Deviner · feuille « pourquoi » (2.2) | la feuille ouverte (mesure de la feuille) | 377/377, tient | 377/377, tient | 377/377, tient | visible | rien (l'écran derrière est celui de la ligne 31) |
| 33 | Deviner (5.8) | deux cercles, manche 1 sur 2 (long) | 700/462, **+238** | 700/582, **+118** | 719/595, **+124** | visible | cartes 2 et 3 |
| 34 | Deviner (2.1) | « Revoir la révélation › » (court) | 688/462, **+226** | 688/582, **+106** | 688/595, **+93** | visible | cartes 2 et 3 |
| 34 | Deviner (2.1) | « Revoir la révélation › » (long) | 729/462, **+267** | 729/582, **+147** | 748/595, **+153** | visible | cartes 2 et 3 |
| 40 à 42 | Révélation · cartes (2.7a à 2.7c) | fermée, retournée, la dernière avec « Sa raison » | tient | tient | tient | visible | |
| 43 | Révélation · vote (2.7d) | avis de deux cercles | 656/583, **+73** | 703/703, tient | 716/716, tient | visible | le graphique du 2e cercle |
| 44 à 50 | Révélation · auteurs, badge rare, titres (un et trois titulaires), surprise, phrase de la semaine, fin (sur Android, l'icône) | — | tient | tient | tient | visible | |
| 60, 61 | Le Cercle (4.2, 5.13) | six membres ; créateur seul | tient | tient | tient | aucun / visible | |
| 62, 63 | Inviter (1.14) | depuis Nommer ; depuis En attendant | tient | tient | tient (63) | visible | |
| 64 | Annonce d'arrivée (1.10) | Marie est arrivée | 554/554, tient | 674/674, tient | — | visible | |
| 65 | Thomas devine Marie (1.11) | texte 1, avant le pari | 621/583, **+38** | 703/703, tient | — | visible | |
| 70, 71 | Moi (4.1) | trois curseurs ; sept curseurs | tient (il reste 60 px à sept curseurs, SE) | tient | tient | aucun | |
| 72 | Réglages (5.7) | deux cercles | 880/583, **+297** | 880/703, **+177** | 880/716, **+164** | aucun | Compter mes gestes, Signaler un problème, Tout effacer |
| 73 | Qui, durée, droits (N6) | depuis les Réglages | 7053/583, **+6470** | 6751/703, **+6048** | 7583/716, **+6867** | aucun | presque tout |
| 80 | Ouvre cette page dans Chrome (N2) | Firefox sur Android | — | — | 780/780, tient | aucun | |

**Non mesurés :**
- la fiche d'un texte (5.4) ;
- les écrans du jeu entier qui n'existent pas encore : Historique, Mes titres, titres passés, écran d'un proche, pause, Quitter ;
- l'adresse e-mail et le code (voie éteinte) ;
- les refus courts (manche fermée, réponse en retard, liens).

## 3. Les remèdes, du moins cher au plus cher

### 3.1 Niveau 1 : CSS seul, pas un mot changé, rien de déplacé (mesuré)

À ajouter dans `public/style.css`. Le même fichier sert l'iPhone et Chrome.

```css
.corps { padding-top: 8px; padding-bottom: 8px; gap: 8px; }            /* au lieu de 12 et 10 */
.avis-ligne:empty { position: absolute; width: 1px; height: 1px; min-height: 0; margin: 0;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap; }       /* la ligne d'avis vide ne réserve plus 21 px + l'écart */
.frise { gap: 4px; padding: 0; }
.station .rond-etape { width: 28px; height: 28px; margin-bottom: 2px; } /* au lieu de 32 */
.station::before, .station::after { top: 13px; }
.station::before { right: calc(50% + 18px); }  .station::after { left: calc(50% + 18px); }
.station:is(.fait, .rien)::after, .station:is(.fait, .rien) + .station::before { top: 12px; }
.opts { gap: 5px; }                                                     /* les rangées restent à 44 px */
.lines + .small { font-size: 0.78rem; }                                 /* la mention de l'IA sur une ligne (mieux : une classe à elle) */
.hier { flex-wrap: nowrap; }
.hier > span:first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hier > .link { margin-block: -12px; flex: none; }                      /* « Relire » garde 44 px de zone tactile, sur la même ligne */
.guess { padding: 8px 10px; gap: 6px; }
@media (max-height: 700px) { h1.ttl { font-size: 1.5rem; } .face.L .dot { width: 56px; height: 56px; font-size: 1.5rem; } }
```

**Effet mesuré.** Tiennent désormais :
- partout : la raison du défi, le compte, « Thomas devine Marie », 1.13 sans bloc ;
- sur l'iPhone 15 et l'Android : le texte du défi, Deviner sans la ligne de la révélation, et la raison 2.4.

Le gain par écran est de 30 à 120 px. La ligne d'avis vide pesait à elle seule 29 px dans la zone du bas de Deviner, de la raison et du défi. Les captures ont été regardées : la frise à 28 px reste lisible, et la ligne « Hier : … · Relire » tient sur une ligne.

### 3.2 Niveau 2 : la mise en page, sans un mot (mesuré)

- **Interlignes** : `.lines { line-height: 1.35 }` et `.ttl { line-height: 1.15 }`. Gain de 9 à 10 px.
- **Le bandeau de 1.12 et 5.12 devient la légende de la frise**, juste dessous, en petit et sans carte. Les mots restent : sur deux lignes, il passe de 68 à 40 px ; sur une ligne (mots du 3.3), à 20 px.
- **« Finir / Revoir la révélation › » monte dans la ligne d'en-tête, à droite.** C'est déjà le modèle de « ⚙ Réglages » dans Moi et de « Inviter » dans Le Cercle. Gain de 52 px sur Deviner, Répondre et En attendant, chaque jour.
  - Mesuré sur 360 px de large avec le mot court du 3.3. « Finir la révélation › » ne tient pas à côté de « Aujourd'hui · mercredi » sur 360 px.
  - Code : `aujourdhui.js`, poser la ligne dans `.hd` au lieu de `corps.prepend`.
- **Deviner : le nom du cercle entre dans la ligne « Hier »** : « Famille · Hier : {titre}… · Relire ». Gain de 17 px.
  - Avec deux manches : « Amis · 2 sur 2 · Hier : … ».
  - Code : `deviner.js`.
- **Raison (2.4 et 1.4) : le rappel et le lien de retour ne font plus qu'une ligne** (mots au 3.3). Gain de 28 px.

**Effet mesuré, niveaux 1 à 3 ensemble, sur l'iPhone 15 et l'Android :**
- **tout tient** : Répondre (lancé, court ou long, avec la révélation à revoir), la raison, Deviner (trois cartes, deux cercles, avec la révélation à revoir), le défi, le vote ;
- il reste **+12 / +16** en 1.12 et 5.12 avec un texte long, que la répartition du 3.4 couvre ;
- il reste **+11** sur l'iPhone 15 pour Deviner quand « Devine aussi pourquoi » est apparu (voir 3.4) ;
- En attendant reste au chantier Aujourd'hui.

### 3.3 Niveau 3 : les mots (UX, exacts)

1. **1.12, cercle de moins de trois membres** (`repondre.js`, `pour_l_instant_moins_de_trois`).
   - Aujourd'hui : « Rien à deviner pour l'instant. Réponds : dès que vous serez trois, ton cercle pourra te deviner. »
   - Proposé : « **Rien à deviner tant que vous n'êtes pas trois.** » Il tient sur une ligne (mesuré, 20 px).
   - Cela **modifie les mots validés par D-011** (« dès que vous serez trois ») et `produit.md` §5 (premier jour, l. 138). Le sens est le même.
   - Variante qui garde D-011 mot pour mot : garder la phrase actuelle en légende sur deux lignes. Elle coûte 20 px de plus, et l'écran se répartit alors plus souvent.
2. **1.12, premier jour** (`pour_l_instant`).
   - Aujourd'hui : « Rien à deviner pour l'instant. Réponds : à 18h, ton cercle pourra te deviner. »
   - Proposé : « **Rien à deviner pour l'instant. À 18h, on te devine.** » Il devrait tenir sur une ligne (51 signes), mais ce n'est pas mesuré : cet état n'était pas dans les scènes.
   - Touche aussi `produit.md` §5, l. 138.
3. **5.12** : « Rien à deviner aujourd'hui. » ne change pas ; il devient lui aussi une légende.
4. **La ligne de la révélation** (`textes/revelation.js`, `rouvrir`).
   - Aujourd'hui : « Finir la révélation › » et « Revoir la révélation › ».
   - Proposé : « **La révélation ›** » dans les deux cas, en lien dans l'en-tête. Le geste ne change pas : « finir » reprend où on s'était arrêté, « revoir » repart du début (CONTRAT, l. 330, 376 et 900, mots à aligner).
   - À accorder avec l'agent qui revoit Aujourd'hui, s'il renomme la station « 18h » de la frise.
5. **Raison (2.4 et 1.4).**
   - Aujourd'hui : le lien « ← Changer ma position », puis la ligne « {titre} · Ton avis : {position} ».
   - Proposé : une seule ligne-lien, « **← Ton avis : {position}** ». VoiceOver lirait « Changer ma position. Ton avis : Favorable. »
   - Le titre du texte part de cet écran : il était sur l'écran d'avant.
6. **Les mots de la répartition (3.4)** : « **Donner mon avis** » (bouton de l'écran du texte) et « **← Relire le texte** » (retour depuis l'écran des positions). Pour Deviner en pages, j'ai mis « Suivant » et « ← Retour », mots déjà en usage. Plus des points de progression, sans mots.
7. **Ce que je ne change pas.**
   - La ligne de la règle de Deviner, D-024 : « Un proche par réponse, chacun une fois. Si deux ont donné la même, l'un ou l'autre est juste. » J'ai cherché à n'afficher la seconde phrase que si deux cartes sont identiques. C'est faux : le jumeau de D-024 est un proche dont la carte n'est pas servie, invisible au joueur. La phrase reste, sur ses deux lignes.
   - « Une fois validé, tu ne peux plus changer. » (D-052) reste sous « Valider ».
   - La mention de l'IA (N4) reste, plus petite, jamais repliée.

### 3.4 Niveau 4 : répartir quand ça ne tient pas (D-112 point 2)

Ces budgets sont calculés sur l'iPhone SE à partir des hauteurs mesurées, bloc par bloc, après les niveaux 1 à 3. Ils ne sont pas encore mesurés d'un seul tenant.

Le mécanisme est commun :
- on dessine l'écran entier ;
- si `.corps` déborde, on le redessine aussitôt en deux temps, avant que le navigateur affiche quoi que ce soit ;
- on vérifie de nouveau quand les polices sont chargées.

Sur un grand écran, rien ne change : les maquettes y restent telles quelles.

- **Répondre (2.3, 1.12, 5.12) et le texte du défi (1.2, N16) : « lire », puis « ton avis ».**
  - Premier écran : en-tête, frise, légende, étiquette, titre, trois lignes, mention de l'IA, et « Donner mon avis » en bas. Il fait 348 px pour un cercle lancé, 376 px en 1.12 et 334 px pour le défi (sur 519 ou 583). Même un texte au maximum du format tient.
  - Second écran : « ← Relire le texte », la frise, le titre sur une ligne, « Ton avis ? », les cinq positions et « Suivant ». Il fait 424 px (406 px pour le défi).
  - Répondre devient alors trois écrans, avec la raison. Il en a deux sur un grand écran.
- **Deviner (2.1, 5.8) : les cartes en pages quand trois ne tiennent pas.**
  - Page 1 : cartes 1 et 2, « Suivant », environ 440 px sur 491.
  - Page 2 : « ← Retour », la carte « qui et pourquoi » seule (règle 9 : elle vient toujours en dernier), « Valider » et la ligne de D-052. Environ 410 px.
  - Les visages déjà posés restent grisés d'une page à l'autre (même logique).
  - **Le choix des pages se fait à l'ouverture de la manche.** Il compte la place de « Devine aussi pourquoi » dès le départ, pour que l'écran ne saute pas au milieu du geste. Sur l'iPhone 15, ces 11 px se regagnent en serrant l'écart entre cartes (10 → 6 px).
  - Un cercle de 10 (neuf visages sur deux rangs) passe à une carte par page, sans autre règle.
- **La raison (2.4)** : sans la frise sur cet écran, on mesure 489 px sur 519 avec quatre raisons de deux lignes. Avec la frise : 546 px, qui ne tient pas.
  - Cela modifie D-104 point 2 pour le seul écran 2.4. La frise reste sur 2.3, juste avant.
  - Conséquence pour Contenu : sur un SE, une seule raison de trois lignes passe (plus de 85 signes environ). Le plafond de 110 signes de `FORMAT.md` (C5) ne garantit plus l'écran. À mesurer par Contenu sur le vrai lot, que je n'ai pas ouvert.
- **Le vote (2.7d)** : un cercle par écran au-delà du premier. Il reste environ 425 px sur 583 avec un cercle. Pas de mots nouveaux : l'étiquette est le nom du cercle, la ligne de l'avis est déjà écrite.
- **Les Réglages (5.7)** : une page principale et une sous-page « Tes données ».
  - Page principale :
    - COMPTE : Pseudo ›, Connexion, Me déconnecter ;
    - CERCLES : la ligne des cercles ;
    - la bascule « Recevoir le message de 18h », sans son étiquette ;
    - « Tes données › » ;
    - « Signaler un problème › », sans l'étiquette AIDE ;
    - « Tout effacer », qui reste à ce niveau pour qu'Apple le trouve sans détour.
    - Cela fait 550 px sur 583.
  - Sous-page « Tes données » :
    - « Qui, durée, droits › » ;
    - « Emporter mes données › » ;
    - la bascule « Compter mes gestes dans les totaux » et son explication ;
    - la ligne des 12 mois.
    - Cela fait environ 440 px.
  - Juridique doit valider la place de ces deux dernières lignes.
- **En attendant (2.5, 1.13)** : c'est le chantier de l'autre agent. Voici son budget. Après les niveaux 1 et 2, il reste à gagner :
  - avec le cercle lancé et le bloc du message, 10 px sur le SE ;
  - avec le cercle incomplet et le bloc, 175 px sur le SE, 32 px sur l'iPhone 15 et 42 px sur l'Android.

  Ma proposition : le bloc du message de 18h devient son propre écran, montré une fois, juste après la première réponse. L'explication qui précède la demande d'iOS reste, condition 1 de D-005. Aujourd'hui, « Recevoir le message de 18h » est sous le pli sur les trois tailles quand le cercle est incomplet.

### 3.5 Le même tableau, après les remèdes (écarts en px ; « tient » sans défilement)

| Écran (état) | Origine SE / 15 / Android | Niveau 1 | Niveaux 1 à 3 (mesuré) | SE avec la répartition (calculé) |
|---|---|---|---|---|
| Défi, texte (long) | +126 / tient / +10 | +38 / tient / tient | +29 / tient / tient | 334 et 406 sur 583 |
| Défi du créateur, texte | +146 / tient / — | +58 / tient | +49 / tient | idem |
| Répondre, lancé (long) | +179 / +40 / +63 | +122 / +2 / +6 | +108 / tient / tient | 348 et 424 sur 519 |
| Répondre, lancé (court) | +107 / tient / +17 | +50 / tient / tient | +41 / tient / tient | idem |
| 1.12 (long) | +257 / +117 / +141 | +198 / +78 / +82 | +132 / +12 / +16 | 376 et 424 (de même sur 15 et Android) |
| 5.12 (long) | +236 / +96 / +120 | +177 / +57 / +61 | +132 / +12 / +16 | idem |
| Répondre + révélation à finir (long) | +233 / +94 / +117 | +174 / +54 / +58 | +108 / tient / tient | 348 et 424 |
| Raison 2.4 (long) | +136 / +16 / +3 | +75 / tient / tient | +27 / tient / tient | sans frise : 489 sur 519 |
| Deviner (long) | +213 / +93 / +99 | +98 / tient / tient | +81 / tient / tient | 2 pages : ~440 et ~410 sur 491 |
| Deviner + révélation à revoir (long) | +267 / +147 / +153 | +150 / +30 / +17 | +81 / tient / tient | idem |
| Deviner, « Devine aussi pourquoi » | +265 / +145 / +151 | +148 / +28 / +15 | +131 / +11 / tient | idem |
| Deviner, deux cercles | +238 / +118 / +124 | +121 / +1 / tient | +104 / tient / tient | idem |
| Vote, deux cercles | +73 / tient / tient | +41 | +41 | ~425 sur 583 |
| Réglages | +297 / +177 / +164 | — | — | 550 et ~440 sur 583 |
| En attendant 1.13, bloc | +240 / +96 / +107 | +177 / +34 / +44 | +175 / +32 / +42 | chantier Aujourd'hui |

### 3.6 Le garde-fou

Ajouter à `tests/navigateur/verifier-ecran.js` une règle simple : en 375 × 667, `.corps` et `.feuille-defile` ne débordent pas. On la fait tourner sur chaque écran des tests navigateur, avec des données de test à la longueur maximale du format.

Elle devient le test d'acceptation de D-112, et celui des lots 5 à 7. Sans elle, chaque nouvel écran du jeu entier (D-110) réintroduira le défilement.

Une ligne d'avis qui apparaît (une erreur, « Pas encore envoyé ») ajoute 21 px. Chaque budget garde donc environ 24 px de marge. Sinon, c'est le défilement de secours qui prend le relais.

### 3.7 Les exceptions à présenter au porteur (D-112 point 3)

1. **« Qui, durée, droits »**, la page (N6) et la feuille de la carte d'accord : de 6 000 à 7 000 px de texte imposé par Juridique. Je propose de garder le défilement ici.
   - Une autre voie : un sommaire, puis une page par section.
   - C'est à Juridique de dire si ce découpage est permis. Même une section peut dépasser un écran.
2. **Le texte agrandi par le joueur** : la taille de police de Chrome ou d'Android, ou le mode « Zoom » de l'affichage d'iOS, qui donne un écran plus petit que 375 × 667. On garde le défilement de secours : `.corps` ne passe jamais en `overflow: hidden`.
3. **À surveiller, sans en faire une exception** :
   - Moi a 60 px de marge sur un SE à sept curseurs. Avec les tempéraments, Mes titres et l'Historique (lot 6), il faudra une sous-page.
   - Le Cercle, avec les barres « Où chacun se place » (lot 5), aussi.
   - L'Historique et les titres passés se font par pages (D-112 point 2).

## 4. Effort et calendrier

| Bloc | Contenu | Construction | Relectures |
|---|---|---|---|
| A | Niveaux 1 et 2 en CSS (3.1, interlignes, légende) | 2 à 3 h, tests et captures compris | Direction artistique (frise à 28 px, interlignes) ; Juridique (taille de la mention de l'IA) |
| B | Déplacements et mots sans nouvel écran : la révélation dans l'en-tête ; la légende et ses deux phrases ; le cercle dans la ligne « Hier » ; « ← Ton avis : … » ; 2.4 sans frise | 3 à 4 h ; une dizaine de lignes de tests à reprendre (« Changer ma position », « Finir / Revoir la révélation », « Rien à deviner pour… ») | Cohérence, Vérificateur |
| C | Répartir : « lire / ton avis » (Répondre et défi), Deviner en pages, un cercle par écran au vote, la sous-page des Réglages | 1 à 1,5 jour, tests navigateur en 375 × 667 compris | UX, Cohérence, Vérificateur ; Juridique pour les Réglages |
| D | Le garde-fou du 3.6 | 2 à 3 h | revue de code |
| — | En attendant | avec le chantier Aujourd'hui | — |

Total : environ 2 à 2,5 jours de construction, plus une demi-journée de relectures. Les captures pour l'App Store (`outils/captures-app-store.ts`) sont à refaire ensuite.

**Le samedi 26.** D-110 a déplacé l'envoi : le plan (`plan-jeu-entier-avant-sortie.md`, partie F) dit au plus tôt le mardi 29, avec l'intégration le dimanche 27. Ce plan demande aussi de fusionner le défilement avant les lots 5 et 6 (partie B). Proposition :
- jeudi 24 : A et B ;
- vendredi 25 : C et D ;
- samedi 26 : les relectures ;
- dimanche 27 : l'intégration, et tout part dans la version pour Apple.

Si un premier passage chez Apple était gardé (question de D-110 point 3), seuls A et B, une demi-journée, peuvent y entrer à temps. Avec eux, l'iPhone 15 et l'Android tiennent presque partout. Le SE reste à faire.

Comment ça arrive aux joueurs :
- pour Chrome, chaque bloc arrive par une simple mise en ligne, jamais entre 17h30 et 18h30 ni pendant une relecture d'Apple (D-102 point 2) ;
- pour l'iPhone, il faut une nouvelle fabrication, car l'application embarque `public/` (`capacitor.config.json`, `webDir`).

## 5. Décisions touchées

- **D-112** : appliquée. Les exceptions sont au 3.7 ; elles sont à présenter au porteur une par une.
- **D-014**, maquettes. D-112 point 4 les touche déjà. Le détail par maquette :
  - 1.12 et 5.12 : le bandeau devient une légende ;
  - 2.1 et 5.8 : le cercle passe dans la ligne « Hier », et les pages sur petit écran ;
  - 2.3, 1.2 et N16 : deux temps sur petit écran ;
  - 2.4 : la ligne de retour fusionnée, sans frise ;
  - 2.7d : un cercle par écran ;
  - 5.7 : la sous-page ;
  - la ligne E3 monte dans l'en-tête.

  **D-022** (« les maquettes de la journée restent telles quelles ») est déjà dépassée par D-112 pour ces écrans ; je le signale explicitement.
- **D-104 point 2** : la frise quitte 2.4. Il reste 1.12, 1.13, 2.1, 2.3, 2.5, 5.8 et 5.12. Les ronds passent de 32 à 28 px, ce qui touche le dessin de la Direction artistique (`premier-jour-direction-artistique.md`, partie 1).
- **D-011** : les mots « dès que vous serez trois » changent (3.3, point 1), avec la variante qui les garde. La liste des cinq rangées ne change pas.
- **`produit.md` §5** :
  - le premier jour (l. 138) : mots ;
  - les lignes à 44 px : tenues, « Relire » compris ;
  - la mention de l'IA (N4) : jamais repliée, plus petite.
- **D-024 et D-052** : inchangées, c'est vérifié (3.3, point 7).
- **D-005, condition 1** (N10) : l'explication reste. Seule sa place change, et c'est au chantier Aujourd'hui.
- **E3 et CONTRAT** (l. 330, 376 et 900) : un seul mot pour les deux états de la ligne de la révélation.
- **`textes/FORMAT.md` C5** : le plafond de 110 signes par raison ne garantit plus 2.4 sur un SE.
- **Le plan du jeu entier**, lots 5 et 6, comme le dit D-112 point 4 : budgets de Moi et du Cercle, pages.
- **D-102** : A, B et C sont des choix courants, donc décidables par délégation. Aucun ne touche une règle ni la promesse. La raison écrite sous « Autre », si elle vient (D-110 point 3), devra s'ouvrir dans une feuille pour garder 2.4 dans son budget.

## 6. Limites et doutes

- **Chromium, pas WebKit.** Les métriques des polices dans l'application iPhone peuvent différer de quelques pixels. Plusieurs écrans tiennent à moins de 10 px près : Réglages à 550 sur 583, la raison à 489 sur 519. Il faut une vérification sur un vrai iPhone.
- **Les textes sont inventés**, à la longueur maximale du format. Je n'ai pas ouvert le vrai lot.
- **La fenêtre Android est optimiste.** Avec la barre d'adresse de Chrome visible, beaucoup d'Android en 360 de large ont moins de 780 px. Le mécanisme « répartir si ça déborde » s'y adapte de lui-même, contrairement à un seuil fixe.
- **Les fusions du niveau 2** (la révélation dans l'en-tête, le cercle dans « Hier », la ligne de retour de la raison) ont été mesurées avec du CSS de prototype. Les budgets de la répartition sont calculés, pas mesurés. Le vrai code peut bouger de quelques pixels ; le garde-fou du 3.6 tranchera.
- **Je n'ai consulté ni la Direction artistique ni Game design.** Désaccords possibles : la frise à 28 px et son retrait de 2.4, que la Direction artistique avait dessinée avec UX (D-104 point 2) ; les pages de Deviner, qui cachent une partie de la vue d'ensemble.
- **À tester avec de vraies personnes** :
  - un néophyte comprend-il « Donner mon avis » puis l'écran des positions ?
  - quelqu'un trouve-t-il « La révélation › » en haut à droite ?
  - la légende de 1.12 se lit-elle ?
  - les pages de Deviner gênent-elles le geste « chaque visage une fois » ?

## 7. Fichiers

*Section réécrite par l'orchestrateur : les fichiers de travail sont dans le scratchpad de la session (`ux-defilement/`), qui ne survit pas à la session. Une copie de l'essentiel est dans `docs/etape-6/captures/defilement/`.*

- **Le script de mesure** : `docs/etape-6/captures/defilement/ux-mesure-defilement.ts`. Il se lance depuis `jeu/` : `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node outils/ux-mesure-defilement.ts <dossier> [filtre]`. Il a besoin du correctif du harnais, pour permettre `ecran` et `echelle` sur la version Chrome : `docs/etape-6/captures/defilement/ux-harnais.diff`.
- **Le CSS de prototype** : `docs/etape-6/captures/defilement/ux-niveau1.css`, `ux-niveau2.css` et `ux-niveau3.css` (les fusions, pour la mesure seulement).
- **Les trois captures les plus parlantes**, dans `docs/etape-6/captures/defilement/` :
  - `21-repondre-seul-long-se.png` : 1.12 sur SE, aucune position visible (page entière, le pli en rouge) ;
  - `30-deviner-long-i15.png` : Deviner sur iPhone 15 (page entière, le pli en rouge) ;
  - `34-deviner-revoir-long-i15.png` : Deviner avec la révélation dans l'en-tête, qui tient (ce qu'on voit).
- **Restés dans le scratchpad** : les mesures et captures de chaque niveau (`v1/`, `v1c/`, `n1/`, `n1c/`, `n2/`, `n2c/`, `n3/`) et le tableau brut (`ux-tableau-origine.md`).
