<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo refaite, l'extrait animé : le rapport du constructeur

## Ce qui est fait

Un extrait muet de 11,5 s, vertical 1080 × 1920, 30 images par seconde, calé sur une grille de 120 battements par minute. Il compte six mesures de deux secondes, et il se passe quelque chose à chaque temps.

L'histoire, en une phrase par mesure :
1. Trois cartes se retournent l'une après l'autre (« Très favorable », « Défavorable », « Favorable »), puis « Qui a dit quoi ? » apparaît.
2. Un trait de crayon part de Toi et entoure I. I s'envole et se pose d'un coup sec sur « Très favorable ». Le trait passe à H, qui hésite, puis se pose sur « Défavorable ». Toi hoche la tête, et « Hugo, sûrement. » s'écrit à la main.
3. M se pose sur « Favorable ». Un tampon verrouille les cartes. « 17:59 » roule vers « 18:00 », et un volet rond fait passer du jour au soir.
4. Les ronds s'allument, et un anneau de lumière fait le tour de la table. « Très favorable » se retourne sur « Inès », et I saute de joie. Les deux autres cartes s'en vont. « Défavorable » avance au centre, plus grande, avec H dessus. Elle hésite, puis tout s'arrête un temps.
5. Elle se retourne sur « Marie ». H regagne sa place en haussant les épaules, M prend la place, et le trait saute vers M. « C'était Marie. » apparaît. M fait un clin d'œil, et une onde part de Toi.
6. « Ça alors ! » apparaît. Toi et M rient par trois petits sauts. La caméra recule, et l'extrait finit presque immobile.

Fichiers, tous dans `(scratchpad) motion-extrait/` :
- `(scratchpad) motion-extrait/motion-extrait.mp4` : la vidéo. H.264, yuv420p, faststart, 345 images, 11,5 s, 2,8 Mo, avec une piste son silencieuse.
- `(scratchpad) motion-extrait/motion-extrait-planche.png` : la planche contact, 24 vignettes, une toutes les 0,5 s, chacune marquée de sa mesure et de son temps.
- `(scratchpad) motion-extrait/motion-extrait-minutage.json` : chaque événement, en mesure, temps, fraction de temps et décalage en images, puis en secondes et en numéro d'image.
- `(scratchpad) motion-extrait/motion-extrait.html` : la page. Une seule table de minutage, et une fonction `dessiner(t)` qui ne dépend que de t.
- `(scratchpad) motion-extrait/motion-rendre.js` : le script de rendu.
- `(scratchpad) motion-extrait/motion-extrait-messagerie.mp4` : la copie 720 × 1280 à 1,46 Mbit/s, avec deux images extraites, `motion-messagerie-3s.png` et `motion-messagerie-9s.png`.
- `motion-images/` : les 24 images pleine taille, une toutes les 0,5 s.
- `motion-polices/` : les polices copiées.

**Recaler sur la musique.** Une seule commande, en avant-plan, qui prend environ 40 s :
`cd (scratchpad) motion-extrait && NODE_PATH=(outils node) node motion-rendre.js --video --bpm 118`
Pour suivre un morceau qui n'est pas régulier, remplacer `--bpm 118` par `--temps carte.json`. Ce fichier contient la liste des instants de chaque temps du morceau, en secondes. Les instants des gestes suivent alors la grille, mais leurs durées restent en secondes.

Le dépôt n'a pas été touché : `git status` est vide.

## Le minutage réel (à 120 battements par minute)

| s | Mesure · temps | Événement |
|---|---|---|
| 0,00 / 0,50 / 1,00 | M1 T1 / T2 / T3 | Les trois cartes se retournent (0,3 s chacune) |
| 1,37 → 3,50 | M1 T4 → M2 T3 et demi | « Qui a dit quoi ? » (pleinement visible à 1,50 s) |
| 1,83 → 2,33 | M1 T4 et 2 tiers | Le trait part de Toi et entoure I |
| 2,13 → 2,50 | M2 T1 et quart | I vole et se pose, coup sec au temps 2 |
| 2,70 → 3,00 | M2 T2 | Le trait saute vers H |
| 2,95 → 3,22 | M2 T2 | H hésite (deux oscillations) |
| 3,15 → 3,50 | M2 T3 | H vole et se pose, rebond au temps 4 |
| 3,50 → 3,90 | M2 T4 | Toi hoche la tête |
| 3,60 → 4,20 | M2 T4 | « Hugo, sûrement. » s'écrit (0,6 s) |
| 3,62 → 4,00 | M2 T4 | M vole et se pose au temps 1 de M3 |
| 4,40 → 4,50 | M3 T2 | Le tampon, qui frappe sur le temps |
| 4,50 → 4,75 | M3 T2 | La queue du trait s'efface ; la boucle reste autour de H |
| 4,62 → 6,25 | M3 T2 et demi | « 17:59 » |
| 5,00 → 5,30 | M3 T3 | Il roule vers « 18:00 » |
| 5,30 → 5,90 | M3 T3 | Le volet rond fait passer du jour au soir |
| 5,87 → 6,50 | M4 T1 | Les ronds s'allument et l'anneau de lumière fait le tour |
| 6,02 → 6,80 | M4 T1 → T2 | Élan, puis « Très favorable » se retourne en 19 images ; « Inès » paraît à 6,5 s |
| 6,55 → 7,00 | M4 T2 | I saute de joie, avec une lueur |
| 7,00 → 7,45 | M4 T3 | « Défavorable » avance au centre ; les deux autres cartes s'en vont ; I et M regagnent leur place |
| 7,33 → 7,63 | M4 T3 | La carte hésite (±3°, deux fois) |
| 7,45 → 8,00 | M4 T4 | Le suspense : tout s'arrête sauf elle |
| 7,67 → 8,30 | M5 T1 | Elle se retourne ; « Marie » paraît à 8,0 s |
| 8,05 → 8,55 | M5 T1 | H regagne sa place ; M vole et s'y pose |
| 8,12 → 9,40 | M5 T1 et demi | « C'était Marie. » (pleinement visible de 8,25 à 9,2 s) |
| 8,45 → 8,95 | M5 T1 | H hausse les épaules |
| 8,50 → 8,80 | M5 T2 | Le trait saute vers M |
| 8,85 → 9,30 | M5 T2 | Clin d'œil de M |
| 9,25 → 9,85 | M5 T3 et demi | Toi ouvre grand ; une onde part de Toi |
| 9,43 → 11,00 | M5 T4 | « Ça alors ! » (pleinement visible de 9,57 à 10,75 s) |
| 10,00 / 10,25 / 10,50 | M6 T1, croches | Les trois sauts de rire |
| 10,00 → 11,50 | M6 | La caméra recule |
| 11,00 → 11,50 | M6 T3 | Presque immobile |

## Les écarts au découpage, et pourquoi

1. **L'horloge est en Alegreya Sans 800, pas en Alegreya.** Le sous-ensemble d'Alegreya n'a pas de chiffres alignés : on lisait « 18:oo ». Je l'ai vérifié par un test.
2. **Les cartes face cachée portent un « ? » caramel.** C'est sur cette face que le prénom paraît au moment du grand retournement.
3. **Les trois cartes sont en colonne au centre de la table.** Chaque rond se pose sur le bout droit de sa carte, pour que le mot reste entièrement lisible.
4. **Le trait de crayon passe par la droite.** Sa queue longe le bas, puis remonte par le couloir à droite des cartes, pour ne passer sur aucune carte. Elle s'efface juste après le tampon. La boucle, elle, reste autour de H jusqu'à la révélation, puis saute vers M.
5. **Le passage à 7,0 s est une ellipse.** Les cartes « Très favorable » et « Favorable » quittent la table, et I et M regagnent leur place. Ainsi « Favorable » n'est jamais retournée, et la vraie position de Hugo n'apparaît jamais.
6. **« Hugo, sûrement. » s'efface à 7,0 s**, quand sa carte avance.
7. **Les gestes sont avancés pour tomber sur le temps.** Les grands retournements commencent 10 images avant lui, pour que le prénom paraisse exactement dessus. Les textes entrent 4 images avant leur temps, pour être pleins sur le temps (2 images pour « Ça alors ! », voir le point 9).
8. **La caméra pousse plus loin sur la révélation.** Elle va de 1,00 à 1,04 jusqu'au volet, puis de 1,04 à 1,08 jusqu'au suspense, où elle s'arrête. Elle atteint 1,09 à 10 s, puis recule à 1,01. Le découpage disait 1,00 à 1,04 sur chaque bloc ; j'ai poussé davantage sur la révélation, pour l'appuyer.
9. **« C'était Marie. » sort à 9,2–9,4 s au lieu de 9,5 s, et « Ça alors ! » n'est plein qu'à 9,57 s.** Sans ce décalage, les deux phrases se superposaient pendant quatre images, au même endroit, ce qui faisait deux lectures à la fois. Il reste deux images vides entre elles.
10. **Ajouts discrets, tous dans la palette.** Une place vide se marque d'un cercle fin. La boucle du crayon devient miel le soir. Le front du volet porte un mince anneau miel. Le sceau du tampon est un rond miel à double bordure caramel, sans mot. La table du jour est un voile de miel à 15 % sur le lin, avec la double bordure caramel.
11. **La grande carte est un peu plus petite et décalée.** Elle est agrandie de 1,30 fois, au lieu de 1,36 au premier essai, et décalée de 8 px à droite : sinon elle touchait M.
12. **La vidéo porte une piste son silencieuse**, parce que certaines messageries gèrent mal une vidéo sans son.
13. **La durée est de 11,5 s**, pour « environ 11 s » demandées : la fin presque immobile occupe la dernière demi-mesure.

## Ce qui a été corrigé après les contrôles

- Le trait passait sous les cartes : l'ordre des couches était faux.
- La queue du trait traversait les cartes, puis frôlait encore le bout de « Très favorable » vers 2,9–3,2 s. Je l'ai retracée deux fois ; elle ne touche plus aucune carte.
- « Hugo, sûrement. » s'écrivait en 0,23 s au lieu de 0,6 s : le masque était trop large.
- La caméra bougeait pendant le suspense.
- « Défavorable » grossissait au moment du tampon.
- La grande carte touchait M.
- Les cartes qui s'en vont laissaient des fantômes boueux. Elles montent ou descendent désormais en rétrécissant, puis disparaissent vite.
- L'horloge s'affichait en chiffres bas-de-casse. De plus, la fenêtre où roulent les chiffres était trop haute.
- I, en regagnant sa place, passait au-dessus de la grande carte. Son arc est inversé.
- « C'était Marie. » était trop petit : il passe à 124 px.
- L'onde de Toi touchait la ligne du bas.
- La table du jour était grise : elle passe au voile de miel.
- La tête de l'anneau de lumière était trop petite.
- « C'était Marie. » et « Ça alors ! » se superposaient.

Les contrôles finaux, sur le rendu définitif :
- J'ai regardé la planche contact entière, plus d'une vingtaine d'images en pleine taille entre 1,5 et 11 s, et des suites serrées aux passages délicats : le roulement de l'horloge, les retours des ronds, le trajet du trait, la relève des deux phrases.
- Tous les textes visibles restent dans les marges sûres (x 96–984, y 120–1720), et aucun ne fait moins de 30 px.
- Aucune image n'est identique à la précédente. L'écart le plus long entre deux départs d'événements est de 0,57 s.
- Dans la copie 720 × 1280, « Proches et réponses inventés. » se lit nettement, de jour (3 s) comme de soir (9 s).

## Limites

- **Rien n'est calé sur une vraie musique.** Le calage ne vaut que pour une grille régulière à 120 battements par minute. Une fois le morceau choisi, il faudra relever l'instant de chacun de ses temps et refaire le rendu, ce qui prend une commande. Trois points demanderont le morceau :
  - le suspense (7,45–8,0 s) doit tomber sur une pause ou un silence, à créer au montage s'il le faut ;
  - « Marie » (8,0 s) doit tomber sur un temps fort, le premier d'une mesure ;
  - les trois sauts de rire suivent des croches.
- **Le recalage n'est essayé qu'à 120.** Les durées des gestes ne changent pas avec le tempo. Un morceau nettement plus rapide, vers 140, rapprocherait des gestes jusqu'à les chevaucher. Un morceau nettement plus lent, vers 90, créerait des creux. Hors d'environ 110 à 130, il faudra refaire les contrôles de chevauchement et de creux.
- **Il n'y a aucun son**, ni musique ni bruitages. Le tampon, les poses, les retournements et l'onde appellent de petits sons, à faire avec la musique.
- **Je n'ai pas pu regarder la vidéo en mouvement.** J'ai jugé sur des images fixes et des mesures. Le ressenti du rythme, ce qui est « entraînant » ou non, ne se juge qu'en la regardant, avec la musique. Ce jugement reste à faire, par le porteur ou par un relecteur.
- **C'est de la 2,5D** : ombres et perspective simulées, sans vraie 3D. L'écriture à la main se révèle par un balayage, pas trait par trait.
- **Vu seulement sur écran d'ordinateur.** Il faut l'essayer sur un téléphone, en plein écran et après envoi dans une messagerie.
