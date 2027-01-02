<!-- Cohérence, 2 janvier 2027 : les quatre maquettes du portrait des valeurs (D-208), recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

**VERDICT : compatible avec réserves.** Aucune ligne rouge touchée, aucune décision modifiée. Six corrections de mots avant l'envoi (1 à 6), quatre remarques mineures (7 à 10). Aucun dessin n'est à refaire.

## Ce qui tient (vérifié)

- **D-012, D-128, D-208 point 2 (une seule teinte).** Caramel `#8A5714` partout ; miel `#E9B45A` seulement dans la lueur de la table. Les deux sont dans la palette de D-012 et de la même famille ocre. Aucune couleur ne distingue un pôle d'un autre : Sécurité, Privé et Mérite ont la même teinte. Sur la table, les nuances (opacité de 0,54 à 1) disent un degré, pas un côté.
- **D-112.** Liste, toile et table tiennent d'un bloc en 375 × 667. « Aujourd'hui » passe par pages (« Suivant › », page 2 avec « ← Retour »), comme le code.
- **D-026.** Aucun chiffre sur les quatre écrans.
- **§9, ligne par ligne.** Aucun parti, aucun chiffre sur « les joueurs », aucun taux d'accord, aucun classement, aucun désaccord mis en scène, rien qui sorte du cercle.
- **D-207 point 1, D-208 point 1.** Profil inventé, « Ton pseudo », aucune donnée de joueur. Rien n'est présenté comme adopté.
- **Fidélité de « Aujourd'hui »** (`jeu/public/ecrans/moi.js`, `composants.js`, `contrat.ts`) :
  - en-tête, « ⚙ Réglages », trois sous-onglets, pseudo sur la première page seulement : conformes ;
  - pas de titre ni de barre : juste, `barre` est nulle une fois pleine et montrée ;
  - pas de ligne sous la barre : juste, `ligne` est nulle dès qu'un curseur est net ;
  - « Encore flous » (`moi.js`, `encoreFlous`) avant le premier flou : conforme ;
  - « Suivant › » en bas à droite : conforme (`commun.pages.suivant`) ;
  - bandes nettes à 25 % (le plancher), flous du plus étroit au plus large (48, 62, 86, 90) : conforme à la règle 19 ;
  - pas de « Les prochains textes en ajouteront d'autres. » : juste, huit tensions touchées.
- **Libellés.** Les huit paires sont celles de `commun.js` (D-053), dont « Indépendance / Ouverture », « État / Privé », « Décision locale / Décision nationale ». Aucun mot de valeur inventé.
- **Mots de la liste.** « Ce que tu fais passer d'abord » et « quand un vote oblige à choisir » viennent du rapport d'UX (`portrait-valeurs-lecture-ux.md`, lignes 76-77). La forme « La sécurité avant la liberté » vient du §5.
- **Miroir de la liste.** Les quatre bandes nettes sont bien le miroir de celles d'« Aujourd'hui » (2,5 ; 3,5 ; 11,5 ; 19,5 %).

## Corrections

**1. « Net » dit deux choses sur la même planche (contradiction interne ; règle 17, D-208 point 3).**
- Livrable, toile : « Plus la branche est longue, plus ton choix est net. » Table : « Plus une place est éclairée, plus ton choix est net. »
- Source : `contrat.ts`, `CurseurAffiche` : « `net` à W ≥ 8, largeur au plancher ». Net est un état, et les quatre curseurs nets du profil ont la même largeur (25 %, densité 1) sur « Aujourd'hui » et sur la liste.
- Or la toile leur donne quatre longueurs (environ 88, 85, 71 et 56 sur 96) et la table quatre éclats (1 ; 0,96 ; 0,76 ; 0,54). Ces grandeurs suivent la position de la bande vers le pôle, pas la netteté. Le Mérite est « net » à gauche de la planche et « moins net » à droite.
- Correction : dire ce qui est dessiné. Toile : « Plus la branche est longue, plus tu penches de ce côté. » Table : « Plus une place est éclairée, plus tu penches de ce côté. » Mots à valider par UX.
- Si la Direction artistique voulait vraiment dire la netteté, alors les quatre branches nettes doivent avoir la même longueur et les quatre places le même éclat.

**2. Légende de la table contre sa clé (contradiction interne).**
- Légende : « éclairée si le choix est net » (tout ou rien). Clé à l'écran : « Plus une place est éclairée, plus… » (par degrés).
- Correction : aligner la légende sur la clé corrigée au point 1, par exemple « Une place par tension, plus ou moins éclairée. »

**3. Légende de la liste : inexacte pour quatre lignes sur huit.**
- Livrable : « Chaque ligne commence par ce que vous faites passer d'abord. »
- Maquette : les quatre lignes floues commencent par le pôle fixe (« La précaution ou l'innovation »), comme le demande le rapport `portrait-valeurs-deuxieme-tour-da.md` point 2.
- Correction : « Chaque ligne nette commence par ce que vous faites passer d'abord. »

**4. Légendes : des avis écrits comme des faits (D-208 point 1, D-207 point 1).**
- Livrable : « elle se lit bien » (liste, dans la phrase du défaut) ; « elle se lit mal » (toile) ; « lent à lire » (table).
- Source : D-208 point 1, « Les recommandations de l'étude restent des avis » ; D-207 point 1, aucun test de lecture. Le porteur a écrit « pas fan de ces nouvelles propositions » et doit choisir « à l'œil ». La liste est la seule à recevoir un compliment dans son défaut ; « lent à lire » n'est dans aucun rapport.
- Corrections :
  - liste : « Défaut : elle n'a pas de forme à elle. »
  - toile : « Défaut : sa forme change selon l'ordre des branches, et un profil nuancé y paraît tout petit. » Ces deux défauts sont sourcés (`portrait-valeurs-lecture-ux.md` ligne 5 ; `portrait-valeurs-repartir-de-zero-game-design.md` lignes 49-52).
  - table : « Défaut : c'est un emblème plus qu'une lecture, et l'ordre des places ne veut rien dire. » Sourcé (`portrait-valeurs-deuxieme-tour-game-design.md` ligne 83 ; `portrait-valeurs-deuxieme-tour-ux.md` ligne 77).

**5. Légende d'« Aujourd'hui » : « la fin passe en page 2 » n'est vrai que sur petit écran.**
- Source : `moi.js`, lignes 37-45 : les pages se mesurent à l'écran ; « les curseurs du portrait sur un petit écran ».
- Correction : « …et, sur un petit iPhone, la fin passe en page 2. »
- Limite : les six curseurs en page 1 en 375 × 667 sont ceux de la maquette. Je n'ai pas de capture du vrai jeu pour le confirmer.

**6. Le nom « Aujourd'hui » de la première colonne.**
- C'est aussi le nom d'un onglet du jeu (§6), visible en bas de chacun des quatre écrans.
- Source : D-208 point 2 dit « l'écran d'aujourd'hui ».
- Correction : « L'écran d'aujourd'hui ».

## Remarques mineures

**7. Ligne du haut : fidèle à D-208 point 2, une précision conseillée.**
- D-208 ne cite que « libéral en économie, attaché à la sécurité ». Le mérite net et l'innovation qui penche sont des suppositions.
- « Inventé » les couvre. Mais le porteur lira « Le mérite avant l'égalité » sous « ce que vous nous avez dit de vous ».
- Proposition : « Votre portrait, dessiné de quatre façons. Profil inventé : la sécurité et l'économie viennent de ce que vous nous avez dit, le reste est supposé. »

**8. Vocabulaire : « quand un vote oblige à choisir ».**
- Dans le jeu, « vote » est celui de l'Assemblée (`VoteAffiche`) ; le joueur répond à un « texte ».
- Le mot vient d'UX et D-208 point 3 renvoie les mots « à revoir à part » : non bloquant. À noter pour cette revue : « quand un texte oblige à choisir ».
- « Net » et « Encore flou » au singulier, les articles et les minuscules (« Précaution ou innovation ») sont des mots de maquette, hors D-053. Hypothèse raisonnable, même renvoi.

**9. Hors sources, hypothèse raisonnable : aucun tempérament.**
- Un profil de plus de 60 réponses pourrait porter la boîte des tempéraments en tête du portrait (`moi.js`, `boiteDesTemperaments`). La maquette suppose qu'il n'en a aucun.
- À laisser. À dire si le porteur demande pourquoi l'écran réel diffère un jour.

**10. Invisible sur l'image : les textes lus des pages HTML.**
- `aujourdhui.html` écrit « net vers Sécurité » ; le jeu lit « net, vers Sécurité » (`commun.curseurEtats.netVers`).
- À corriger seulement si les pages HTML sont envoyées ou réutilisées.

## Décisions antérieures touchées

Aucune n'est modifiée. Concernées : D-208 points 1 à 3, D-207 point 1, D-012, D-128, D-112, D-026, D-053, règles 17 et 19, §5, §6, §9.

## Limites et doutes

- Dans le temps imparti, j'ai lu D-012, D-026, D-112, D-128, D-207, D-208, les §5 et §9, le code de Moi et les passages utiles des rapports. Je n'ai pas relu `decisions.md` ni `projet.md` en entier, et pas `vision.md`.
- J'ai regardé `planche.png` et `table-ronde.png`. Les trois autres écrans ont été vérifiés par leur HTML et par la planche, pas par leur image seule.
- Ce que codent exactement la longueur des branches et l'éclat des places est déduit des coordonnées : cela ressemble à la position, pas à la netteté. À faire confirmer par la Direction artistique avant d'appliquer le point 1.
- Aucun fichier interdit ouvert, aucun fichier écrit.

Fichiers relus : `docs/maquettes/portrait-valeurs/planche.html` (les quatre légendes et la ligne du haut), `liste.html`, `toile.html`, `table-ronde.html`, `aujourdhui.html`, `aujourdhui-page-2.html` au même endroit.
