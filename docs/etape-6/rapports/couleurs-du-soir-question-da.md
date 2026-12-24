<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Les couleurs du soir : la question et ses images

## En bref

Les quatre images et la planche sont prêtes. Je les ai toutes regardées : rien ne déborde et tout se lit. Tout le texte du bloc dépasse le seuil de 4,5 pour 1 dans les deux options et les deux thèmes. Le plus faible est 5,66 pour 1.

Un point compte pour le porteur. **En thème sombre, les deux options se ressemblent presque.** Le thème sombre du jeu a les mêmes valeurs que la palette du soir. La question se joue donc surtout en thème clair, et le message le dit.

## Ce que montrent les images

- **L'écran :** l'attente sur iPhone SE (375 × 667, densité 2, soit des images de 750 × 1334), avec la zone du haut de 20 px, comme les tests.
- **Ce qu'on y voit :**
  - un cercle de trois : toi, Hugo et Inès (pseudos inventés) ;
  - Deviner et Répondre faits ;
  - « Revoir la révélation › » ;
  - « Qui avait dit quoi ? » ;
  - « Révélation à 18h, dans 4 h 12 » : l'horloge du faux serveur est réglée sur 13 h 48 ;
  - le bouton « Recevoir le message de 18h » et sa phrase ;
  - la phrase du jour et « Voir mon portrait › » ;
  - « Hugo et Inès ont déjà joué. »
- **Pourquoi le bouton est là :** j'ai pris le message encore à demander, parce que c'est l'état qui montre tous les éléments du bloc.
- **Comment c'est fait :**
  - J'ai utilisé le harnais des tests de l'attente. Il sert lui-même la page de la branche, avec un faux serveur.
  - Pour l'option 2, j'ai ajouté une feuille de style avec `page.addStyleTag`. Elle est servie à l'adresse de la page, parce que la page n'accepte que des feuilles venues de son adresse : une balise `<style>` aurait été refusée. Ce réglage de la page n'est pas contourné.
- **Vérifications, pour chaque image :**
  - rien sous le bas de l'écran (0 px) ;
  - rien ne sort du bloc ni de l'écran, aucun texte coupé ;
  - le contrôle d'écran du harnais ne trouve aucun défaut ;
  - aucune erreur dans la page, aucune requête refusée.

## Les couleurs de chaque option

Aucune couleur nouvelle.

**Option 1, « Couleurs du soir (recommandé) » : la branche telle quelle.**
- **Thème clair :**
  - le bloc est en brou #1C1612, avec une lueur de miel #E9B45A à 30 % en haut, sans filet ;
  - le titre et le texte du bouton sont en encre claire #F2ECE3 ;
  - le compte à rebours et le bord du bouton sont en miel #E9B45A ;
  - la petite phrase est en gris clair #B8ACA2 ;
  - le rond de 18h a un fond brou, avec le trait et les chiffres en miel et un halo de miel ;
  - l'écran est en lin #F2EEE8.
- **Thème sombre :**
  - le bloc est en noyer #29211B, avec la même lueur à 30 % et un filet de miel (#E9B45A à 35 %) ;
  - les textes sont dans les mêmes couleurs ;
  - le rond de 18h a un fond noyer, avec le trait en miel ;
  - l'écran est en brou #1C1612.

**Option 2, « Couleurs du jour, lueur de miel ».**
- **Où sont ses couleurs :**
  - Pour le bloc, le code les donne. Le commentaire de `style.css` dit de retirer la ligne de palette de `.soiree` ; chaque règle retombe alors sur sa valeur de repli. Ma feuille fait exactement cela.
  - Pour le rond de 18h, le code ne dit rien : c'est un choix de la Direction artistique, expliqué plus bas.
- **Thème clair :**
  - le bloc est blanc #FFFFFF, le fond des cartes du jour, avec une lueur de miel à 22 %, sans filet ;
  - le titre, le texte du bouton et le bord du bouton sont en encre #2A211C ;
  - le compte à rebours est en caramel #8A5714 ;
  - la petite phrase est en gris #6B5F57 ;
  - le rond de 18h a un fond blanc, avec le trait et les chiffres en encre, et garde son halo de miel.
- **Thème sombre :**
  - le bloc est en noyer #29211B, avec une lueur à 22 % et sans filet ;
  - le titre, le texte du bouton et le bord du bouton sont en encre claire #F2ECE3 ;
  - le compte à rebours est en miel #E9B45A ;
  - la petite phrase est en #B8ACA2 ;
  - le rond de 18h a un fond noyer, avec le trait et les chiffres en encre claire.
- **Pourquoi j'ai changé le rond :** dans le code, il n'est pas lié à la ligne de palette du bloc, et il resterait brun foncé et miel. L'option 2 montrerait alors encore les couleurs du soir avant 18h, ce qui contredit ce qu'elle promet. Je l'ai donc allumé comme le rond « en cours » de la frise.

## Les contrastes mesurés

Méthode :
- Sur chaque capture, j'ai rendu le texte du bloc transparent pour lire le vrai fond, lueur comprise.
- J'ai comparé la couleur de chaque ligne à chaque pixel de fond sous elle.
- Le tableau donne le pire pixel. Seuil : 4,5 pour 1.

| Texte | Soir, clair | Jour, clair | Soir, sombre | Jour, sombre |
|---|---|---|---|---|
| « Qui avait dit quoi ? » (25,6 px, gras) | 8,15 | 13,94 | 7,17 | 8,59 |
| « Révélation à 18h, dans 4 h 12 » (16 px) | 6,89 | **5,66** | 5,99 | 6,58 |
| « Recevoir le message de 18h » (16 px) | 14,63 | 15,51 | 12,79 | 12,94 |
| « Pas de relance… » (13,6 px) | 8,07 | 6,18 | 7,13 | 7,13 |
| « 18h » dans le rond (11,8 px, gras) | 9,30 | 15,23 | 8,17 | 12,98 |

Le rapport d'UX et de la Direction artistique donne 15,2 pour 1 pour l'encre sur le brou uni. Sous la lueur, le titre descend à 8,15 au pire en thème clair : c'est encore loin au-dessus du seuil.

## Le message (à envoyer seul)

> Les images montrent l'écran d'un joueur qui a fini sa journée et attend 18h.
> À gauche, le bloc qui annonce 18h prend déjà les couleurs de la révélation, brun foncé et miel.
> Le joueur a ainsi un avant-goût du soir, sur le bloc qu'il voit en premier.
> À droite, ce bloc garde les couleurs du jour, avec une légère lueur dorée.
> Les couleurs du soir restent alors réservées à la révélation, à 18h.
> En thème sombre, le jeu est déjà brun foncé : les deux ne diffèrent que par quelques traits dorés.

## Le QCM (quand le porteur a dit qu'il a lu)

```json
{
  "questions": [
    {
      "question": "Sur l’écran où le joueur attend 18h, le bloc qui annonce la révélation prend-il déjà les couleurs du soir, brun foncé et miel ?",
      "header": "Bloc de 18h",
      "multiSelect": false,
      "options": [
        { "label": "Oui, les couleurs du soir (Recommandé)", "description": "Un avant-goût de 18h, sur le bloc que le joueur voit en premier." },
        { "label": "Non, les couleurs du jour", "description": "Le bloc garde une lueur dorée ; les couleurs du soir restent réservées à la révélation." }
      ]
    }
  ]
}
```

## Décisions touchées

- **D-012** (« La Tablée ») : la palette du soir était réservée à la révélation.
- **D-014** (les maquettes validées) : l'attente, écrans 2.5 et 1.13.
- **D-115** dit qu'il ne décide pas cette question : elle reste ouverte.
- Ce livrable doit encore passer par Cohérence et le Vérificateur avant d'aller au porteur.

## Limites et points pour l'orchestrateur

- **Si le porteur choisit l'option 2, il ne suffit pas de retirer la ligne du bloc.**
  - Il faut aussi changer le rond de 18h.
  - Le test « un seul rond allumé » de `aujourdhui-attente.test.ts` attend le brou `rgb(28, 22, 18)` sur ce rond : il faudra l'adapter.
- **Sur le blanc, la lueur à 22 % est très discrète** : au plus #FAF0DE. C'est la valeur du code. La Direction artistique pourrait la porter vers 35 %. Le compte à rebours en caramel tomberait alors à environ 4,9 pour 1 : c'est un calcul, pas une mesure, et c'est proche du seuil.
- **En option 2, thème clair, le bloc blanc se détache peu du fond lin** : environ 1,16 pour 1, calculé. C'est son ombre qui le dessine. Ce n'est pas une exigence d'accessibilité pour un bloc qu'on ne touche pas, mais il attire moins l'œil.
- **La copie du lot A contenait des changements en cours d'un autre agent**, notamment `ecrans/repondre.js`, qui dessine l'attente. Les captures montrent l'état du moment. `style.css` n'était pas modifié. Je n'ai touché à aucun fichier de cette copie (son état est le même qu'avant), ni lancé de processus détaché, ni commité quoi que ce soit.
- **Les captures viennent de Chromium**, pas d'un vrai iPhone.

## Fichiers

Images :
- (scratchpad de la session) da-soiree-captures/1-soir-clair.png
- (scratchpad de la session) da-soiree-captures/2-jour-clair.png
- (scratchpad de la session) da-soiree-captures/3-soir-sombre.png
- (scratchpad de la session) da-soiree-captures/4-jour-sombre.png
- (scratchpad de la session) da-soiree-captures/planche.png (1708 × 3086 : deux colonnes, une par option ; deux rangées, clair puis sombre)

Scripts et mesures :
- (scratchpad de la session) da-soiree-captures.ts
- (scratchpad de la session) da-soiree-planche.ts
- (scratchpad de la session) da-soiree-option2.css
- (scratchpad de la session) da-soiree-texte-masque.css
- (scratchpad de la session) da-soiree-mesures.json
