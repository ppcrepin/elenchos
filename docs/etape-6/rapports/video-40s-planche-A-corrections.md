<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Planche A, corrections : le rapport du constructeur

Les deux corrections sont faites, et je n'ai aucun écart à signaler.

## Ce qui a changé
1. **A2 : la carte est descendue pour montrer le médaillon.**
   - Elle passe à 640 × 260 px, de x 220 à 860 et de y 1080 à 1340, centrée en (540 ; 1210).
   - Le texte tient dans 260 px, sans couper : de y 1139 à 1292. Pas besoin de passer à 280.
   - Rien d'autre ne bouge.
2. **La planche est au format commun des trois directions, celui de B.**
   - L'image fait 1080 × 1984.
   - Un bandeau de 64 px au-dessus de la grille, sur fond vernis #17120E : « A · Le Banquet » en lin, Alegreya Sans 700, 32 px.
   - Les quatre images sont à moitié (540 × 960), en 2 × 2 sous le bandeau, séparées par des joints de 2 px en vernis doux #4A3A2C.
   - Le bandeau ne recouvre plus A1 ni A2.
   - Les repères A1 à A4 sont en haut à gauche de chaque image (à 12 px et 10 px du coin), comme sur la planche B. Ce sont des étiquettes vernis doux à texte lin, Alegreya Sans 700, 26 px.

## Le contrôle au rendu
- **Le haut du médaillon se voit en entier :** la bande réservée en double filet et les quatre palmettes du haut. Seul le bas du petit cercle central passe sous la carte.
- **La carte ne touche pas les ronds :** elle s'arrête à x 860, alors que I commence à x 888 ; elle commence à x 220, alors que M finit à x 192. Il reste 28 px de chaque côté.
- **La carte reste dans la coupe :** ses coins du bas sont à 425 px du centre, et le bord de la coupe à 440 px.
- **A1, A3 et A4 n'ont pas changé :** leurs empreintes sont identiques avant et après le rendu. Les quatre images pleine taille restent en 1080 × 1920, sans repère ni bandeau.
- J'ai regardé A2 et la planche : rien ne déborde, et tout se lit.

## Les fichiers
- `(scratchpad) planche-A/planche-A-2.png` (nouvelle A2)
- `(scratchpad) planche-A/planche-A.png` (nouvelle planche, 1080 × 1984)
- Les copies des anciens fichiers :
  - `(scratchpad) planche-A/planche-A-2-v1.png`
  - `(scratchpad) planche-A/planche-A-v1.png`
- Le script : `(scratchpad) planche-A/planche-A-construire.js`

Je n'ai rien écrit dans le dépôt et n'ai lancé aucun processus détaché. Je n'ai rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`.
