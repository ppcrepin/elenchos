<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Planche C, corrections : le rapport du constructeur

Les quatre corrections sont faites. Les fichiers ont gardé leurs noms, dans `(scratchpad) planche-C/`. Rien n'a été écrit dans le dépôt (`git status` vide).

## Ce qui a changé

1. **C3, la carte du soir** (`(scratchpad) planche-C/planche-C-3.png`).
   - La carte reste à sa place de C2 : x 96–856, y 420–680.
   - Fond noyer #29211B, double filet miel de 12 px en haut, comme la carte du jeu.
   - « Très favorable » en Alegreya Sans 700, 48 px, lin du soir.
   - La raison en Alegreya Sans italique 400, 36/46 px, étain du soir.
   - Le rond de 200 px sur la ligne d'I ne bouge pas. Le vide sous le titre est comblé.
2. **C2, les lignes de M et d'I** (`(scratchpad) planche-C/planche-C-2.png`).
   - Elles passent en #8F8A83, toujours à 2 px.
   - La ligne de H reste en encre, à 6 px.
3. **C1, le titre moins gras** (`(scratchpad) planche-C/planche-C-1.png`).
   - Alegreya Sans 800, 112/116 px, à x 96 à partir de y 236.
   - Le bloc s'arrête à y 584. La ligne reste à y 640.
4. **La planche au format de B** (`(scratchpad) planche-C/planche-C.png`).
   - Image de 1080 × 1984.
   - Bandeau de 64 px « C · Contrepoint » : Alegreya Sans 700, 34 px, texte encre sur fond #FAF9F6, filet encre de 2 px dessous.
   - Les quatre images réduites de moitié en 2 × 2, joints encre de 2 px.
   - Repères C1 à C4 en haut à gauche, du même dessin que ceux de B.

C4 ne change pas.

Les anciennes versions sont gardées :
- `(scratchpad) planche-C/planche-C-1-v1.png`
- `(scratchpad) planche-C/planche-C-2-v1.png`
- `(scratchpad) planche-C/planche-C-3-v1.png`
- `(scratchpad) planche-C/planche-C-v1.png`
- `(scratchpad) planche-C/planche-C-rendre-v1.js`, l'ancien script.

## Le contrôle au rendu

- **Les tailles :** les quatre images restent en 1080 × 1920, sans repère ni bandeau. La planche fait 1080 × 1984.
- **Rien ne déborde.** Positions mesurées sur les lettres affichées :
  - C1 : le titre va de x 96 à 811, et de y 238 à 582.
  - C2 et C3 : les textes de la carte vont de x 136 à 766, et de y 470 à 621.
  - Tous les textes restent entre y 120 et 1720 et entre x 96 et 984. Aucun n'a moins de 30 px.
  - Le relevé complet est dans `(scratchpad) planche-C/planche-C-controle.txt`.
- **Les contrastes calculés :**

| Ce qui est mesuré | Contraste |
|---|---|
| Lignes de M et d'I (#8F8A83) sur le fond #FAF9F6 | 3,25:1 (1,54:1 avant) |
| Ligne de H (encre) sur #FAF9F6 | 17,95:1 |
| Raison (étain du soir) sur noyer | 7,13:1 |
| « Très favorable » (lin du soir) sur noyer | 13,47:1 |
| Filet miel sur noyer | 8,39:1 |

- **Les polices :** toutes sont chargées. Ce sont celles de `jeu/public/polices/` et les Alegreya Sans 800 et 900 déjà ajoutées à mon dossier.

## Les écarts

- **La carte de C3 se détache peu de la nuit.** Noyer sur nuit donne 1,19:1, et je n'ai ajouté aucune ombre ni aucun contour. On la voit grâce à son filet miel et à ses textes, pas à son bord.
- **Le repère C3 se lit mal sur la nuit.** Je l'ai repris tel quel de B, pour garder le même format sur les trois planches. Il pâtit de la même faiblesse que B4 sur fond sombre.
- **Les lignes de M et d'I** atteignent 3,25:1, le seuil courant pour un trait. Il faudra quand même vérifier qu'elles restent visibles après la compression de la messagerie.
