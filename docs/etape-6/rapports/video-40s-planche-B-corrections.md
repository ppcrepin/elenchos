<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Planche B, corrections : le rapport du constructeur

J'ai fait les deux corrections, je les ai regardées au rendu et je n'ai trouvé aucun écart à la consigne.

## Ce qui a changé

1. **B2 : les deux papiers ouverts portent maintenant une raison sous le pli**, sans guillemets, comme le papier central.
   - Papier « Défavorable » : 480 × 190 px, centré en (340 ; 1420), tourné de 6°. Sous le pli : « Le propriétaire est un épargnant, et sans rendement il vend. »
   - Papier « Favorable » : 360 × 160 px, centré en (796 ; 1436), tourné de −6°. Sous le pli : « raison cachée ».
   - Les raisons sont en Alegreya Sans italique 400, 30/40 px, graphite clair #5F5B55. Les avis restent en Alegreya Sans 700, 40 px, en graphite, au-dessus du pli.
2. **B3 : le cercle au crayon autour du jeton I est supprimé.** Celui de H reste.

La planche a été réassemblée au même format : 1080 × 1984, avec le bandeau et les repères B1 à B4. Les images en pleine taille restent en 1080 × 1920, sans repère.

En comparant l'ancienne et la nouvelle planche case par case, B1 et B4 sont identiques au pixel près. Seules les zones des deux corrections ont changé.

## Le contrôle au rendu

- **« Défavorable »** est en 40 px, comme « Favorable », de même graisse et de même couleur (graphite sur blanc), donc au même contraste. Les deux papiers sont tournés symétriquement, de 6° et de −6°.
- **La raison du papier « Défavorable » tient sur deux lignes** : la boîte du texte fait 80 px de haut, soit deux lignes de 40 px. Je n'ai pas eu besoin d'élargir le papier, qui reste à 480 px. « raison cachée » tient sur une ligne.
- **Aucun papier ne touche un jeton ni la carte centrale.** Écarts calculés sur les coins des papiers tournés :

| Papier | Carte centrale | Jeton M | Jeton I | Jeton H |
|---|---|---|---|---|
| « Défavorable » | 87 px | 176 px | 390 px | 675 px |
| « Favorable » | 155 px | 499 px | 213 px | 712 px |

  Les deux papiers sont à 22 px l'un de l'autre, sans se toucher.
- **Zones sûres** : le contrôle automatique ne signale aucun texte hors des zones dans B2 ni B3, et aucun sous 30 px. Le texte des papiers va de x 166 à 872 et de y 1339 à 1508.
- **J'ai regardé B2, B3 et la planche** : rien ne déborde et tout se lit.

## Les fichiers

- **Remplacés :**
  - `(scratchpad) planche-B/planche-B-2.png`
  - `(scratchpad) planche-B/planche-B-3.png`
  - `(scratchpad) planche-B/planche-B.png`
- **Copies des anciennes versions :**
  - `(scratchpad) planche-B/planche-B-2-v1.png`
  - `(scratchpad) planche-B/planche-B-3-v1.png`
  - `(scratchpad) planche-B/planche-B-v1.png`
- **Source mise à jour :** `(scratchpad) planche-B/planche-B-rendre.js`. Il a aussi réécrit `planche-B-1.png` et `planche-B-4.png`, identiques au pixel près.

## Les écarts

- **Aucun écart à la consigne.**
- **Le bord gauche du papier « Défavorable » descend à x 91**, sous la marge de 96. C'est le bord du papier, pas du texte : son texte commence à x 166.
- **Je n'ai rien écrit dans le dépôt.** `git status` y montre `docs/etape-6/questions/video-40s-directions.md` modifié et déjà indexé. Ce n'est pas mon fait : mon script n'écrit que dans `planche-B/`.
