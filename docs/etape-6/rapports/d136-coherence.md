<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# D-136 : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Les faits chiffrés sont fidèles aux rapports cités. La délégation est permise pour les trois points : aucun ne touche une règle du jeu ni la promesse. Aucune ligne rouge du §9 n'est touchée.

Trois réserves de fond, sept de lettre :
1. Le point 1 dit « précise » D-130 point 1, alors qu'il change une image que le porteur a validée.
2. Le point 2 ignore D-118 point 10 a, qui a déjà remplacé la phrase de panne citée.
3. L'en-tête ne cite pas le circuit que D-102 point 1 exige (Cohérence, Vérificateur).

Fichier relu : `docs/decisions.md`, l. 3475 à 3494.

## Ce qui est fidèle

| Affirmation de D-136 | Source |
|---|---|
| 4,47 en étain, sous le seuil de 4,5 | `lot-barre-tours1-2-revue-code.md`, partie 4, point 2 (mesuré, 375 × 667) |
| 3,31 et 4,74 au cœur du halo | `milieu-du-cercle-contraste-da.md`, contrôle de l'orchestrateur (calculés) |
| 6,29 et 6,20 | `lot-barre-tour3-revue-code.md`, point 2 et remarque 1 |
| Taille, graisse, place inchangées ; légende en étain | avis de la Direction artistique ; revue du tour 3, point 1 |
| Un test garde la couleur, un autre les quatre nuances | revue du tour 3, points 2 et 3 |
| « Tu n’es plus dans aucun cercle. » et « Continuer » ; le passage direct écarté | `cercle-liste-vide-ux.md`, parties 2 et 3 |
| « Continuer » déjà employé au refus après 18h | `docs/etape-6/mots-etape2.md`, l. 25 et 284 ; `contenu-test.md`, l. 310 |
| Tableau des dix paires en deux copies, comparées par un test | `lot-barre-tour2-construit.md`, l. 126 |
| Règle 10 et `produit.md` alignés sur D-134 | `d134-regles-coherence.md` ; vérifié dans `regles.md`, l. 240 à 251, et dans `produit.md` |

D-128 et D-131 ne sont pas modifiés. La règle 10 laisse la forme de la barre hors du document (`regles.md`, l. 251) : rien à y reporter.

## Corrections

### 1. D-130 point 1 : « précise » est trop faible (fond)

D-130 point 1 valide les éléments « tels que sur les images ». La couleur de cette mention y est l'étain. La Direction artistique le dit elle-même : « Je ne sais pas si cet écart relève de la délégation ou d'un mot au porteur. »

Actuel :
> **Précise D-130 point 1** : les images validées montrent ce mot en étain ; D-130 ne fixe l'étain que pour la légende. L'image change d'un cran pour un mot, pas sa forme : c'est un accès, ni une règle du jeu, ni la promesse (D-110 point 3, D-102 point 3).

Proposé :
> **Modifie l'image validée par D-130 point 1**, pour la couleur de cette seule mention : les images la montrent en étain. La lettre de D-130 ne fixe l'étain que pour la légende, qui ne change pas. La forme, la place, la taille et le texte tiennent. C'est une retouche de lisibilité : ni une règle du jeu, ni la promesse (D-110 point 3, D-102 point 3).

« C'est un accès » n'a pas de sens établi dans le projet. Je lis « accessibilité » : à confirmer.

Conséquence au point 4. La ligne dite au porteur (« une teinte un peu plus claire, choisie par la direction artistique ») ne dit pas que l'image qu'il a validée change. Proposé : ajouter « que sur l'image que vous avez validée ».

### 2. D-118 point 10 a n'est pas cité (fond)

D-118 point 10 a remplace déjà « Elenchos ne répond pas pour l’instant. Réessaie dans quelques minutes. » par « Elenchos ne répond pas. Réessaie dans un moment. » (à construire ; « le lot A garde les mots actuels »). D-136 cite l'ancienne phrase comme le texte de l'écran, et dit que les autres pannes « gardent leur texte ».

Actuel :
> Avant, l'écran disait « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. », ce qui était faux.

Proposé :
> Avant, l'écran montrait la phrase du serveur muet (dans le code : « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. », que D-118 point 10 a remplace déjà), ce qui était faux deux fois : Elenchos a répondu, et il n'y a rien à attendre.

Actuel :
> En construction au lot 7 écrans, phase 15 ; les autres pannes gardent leur texte et « Réessayer ».

Proposé :
> En construction au lot 7 écrans, phase 15. Les autres pannes ne changent pas ici : elles gardent « Réessayer », et leur phrase suit D-118 point 10 a.

### 3. Le circuit de la délégation manque à l'en-tête (fond, format)

D-102 point 1 : la décision par délégation est inscrite « avec le circuit habituel (Cohérence, Vérificateur) ». D-131 et D-132 citent leurs deux relectures, avec verdict. D-136 ne cite que des revues de code et des avis.

Proposé, à ajouter à la fin de l'en-tête, une fois les deux relectures faites :
> Cette entrée est relue par Cohérence (`rapports/…`, compatible avec réserves, corrections faites), puis par le Vérificateur (`rapports/…`, verdict).

Le nom des fichiers est à poser par l'orchestrateur : je ne l'invente pas.

### 4. Une couleur nouvelle, hors des couleurs nommées (lettre)

`#D8CEC4` n'est nommée ni par D-012 ni par D-130. La Direction artistique l'écrit : « Hors palette du soir. La couleur est écrite en dur. » L'entrée cite D-012 pour le test des nuances seulement.

Proposé, à ajouter au point 1 :
> `#D8CEC4` est une couleur nouvelle, écrite en dur, pour cette mention et pour la palette du soir seulement. Les règles communes de D-012 tiennent : elle ne distingue aucune position, et elle reste dans la teinte de l'étain.

### 5. Contradiction interne : « au plus faible »

Actuel :
> En `#D8CEC4` : 6,29 au plus faible (6,20 en balayant tout le mot), 4,74 au cœur du halo.

Le plus faible est 6,20, pas 6,29. Et 4,74 est calculé, pas mesuré.

Proposé :
> En `#D8CEC4` : 6,20 au point le plus faible, en balayant tout le mot (6,29 sur la grille du test), en 375 × 667 ; 4,74 au cœur du halo, par le calcul. Mesures faites dans Chromium seulement.

Même précision pour l'étain : « il tombait à 4,47 pour 1 en 375 × 667 (4,60 en 360 × 640) ».

### 6. « La phrase est celle de l'écran suivant » : vrai à une exception près (lettre)

L'écran suivant dit : « Tu n’es plus dans aucun cercle. Crée-en un pour rejouer, puis invite tes proches. » (UX). Et D-119 (« Un compte sans cercle : la phrase va sur 5.1 », l. 2645) y met une autre phrase, une fois, après un défi arrêté.

Actuel :
> la phrase est celle de l'écran suivant.

Proposé :
> la phrase est la première de l'écran suivant (`CERCLES.nommer.apresQuitter`), sauf la fois où la phrase du défi arrêté y passe d'abord (D-119).

### 7. « Qui mène à l'écran où l'on nomme un cercle » : pas toujours (lettre)

UX, limites : « Si l'état dit encore « jeu » après le toucher, le joueur revoit le même écran. »

Proposé, à ajouter au point 2 :
> Limite dite par UX : si l'état relu dit encore « jeu », « Continuer » ramène au même écran ; la phrase reste vraie.

UX recommande aussi de ne pas cacher le titre de la liste vide sous un bandeau du réseau. L'entrée n'en dit rien. À dire : retenu ou non.

### 8. Point 3, la lecture VoiceOver : « ensemble » arrondit (lettre)

Source : « Je me range à la lettre de Game design. […] Ma lettre avec « entre » est retirée. »

Actuel :
> la lecture VoiceOver sans « entre » est arrêtée par UX et Game design ensemble (`rapports/voiceover-barre-d134-ux.md`) ;

Proposé :
> la lecture VoiceOver sans « entre » est arrêtée : « Au milieu du cercle : {niveau}. », la lettre de Game design, à laquelle UX se range (`rapports/voiceover-barre-d134-ux.md`). Les phrases suivantes ne changent pas (D-130 point 5) ;

### 9. Point 3, la règle 10 : le verdict manque (lettre)

Actuel :
> relues par Cohérence (`rapports/d134-regles-coherence.md`).

Proposé :
> relues par Cohérence (`rapports/d134-regles-coherence.md`, compatible avec réserves, corrections faites).

### 10. Vocabulaire : « mot » sert à deux choses

D-134 réserve « le mot sous le trait » au niveau écrit dessous. D-136 appelle « ce seul mot » la mention « le milieu du cercle », qui en compte quatre. Le glissement vient de la Direction artistique.

Proposé : « cette seule mention » partout au point 1 et dans le titre, « le mot » restant celui de D-134.

Le reste du vocabulaire tient : cercle, légende, trait, nuances, halo du soir.

## Hors sources

- **Hypothèses raisonnables, à laisser** : « par exemple, le joueur a quitté son dernier cercle sur un autre appareil » (UX le donne comme cas) ; « un étain éclairci ».
- **Non vérifiable par moi** : « phase 15 » (aucun rapport de phase 15 dans `rapports/`) ; le point 4, « dit au porteur dans les points d'étape » (aucune trace écrite dans les sources lues).

## Limites

- **Lecture partielle, pour tenir les cinq minutes.** J'ai lu D-012, D-102, D-110, D-128 à D-136, les passages de D-118 et D-119 trouvés par recherche, et les rapports cités. Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. Une autre décision sur les textes de panne a pu m'échapper.
- **Rien lu sous `jeu/` ni `docs/essai/`**, comme demandé. Je n'ai donc vérifié ni la couleur dans la feuille de style, ni les deux copies du tableau, ni l'état du lot 7 : je m'appuie sur les rapports.
- **`produit.md`, l. 60 et 121** : j'ai compté les deux passages corrigés par recherche, sans lire les lignes entières.
- **Le numéro du point de D-119** cité à la correction 6 n'est pas relevé : à compléter par l'orchestrateur.
- **Le contraste** n'a été mesuré que dans Chromium (revue du tour 3). L'entrée le renvoie à un vrai iPhone : c'est juste, et cela reste dû.
- **Lecture « accessibilité » de « c'est un accès »** : c'est mon interprétation.
- Même famille de regard que l'auteur : un second regard, pas un regard indépendant.
