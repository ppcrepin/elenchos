<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo, Pas de politique à table : la vidéo entière, le rapport du constructeur

La vidéo entière est faite. Elle dure 41,667 s (1250 images), d'un seul tenant, avec la musique. J'ai dépassé le budget : environ deux heures au lieu de 90 minutes. Rien ne manque de ce que demandait le brief.

## Ce qui est rendu

Tout est dans `(scratchpad) motion-fil2/`. L'état d'avant est gardé dans `(scratchpad) motion-fil2/v3/` (17 fichiers).

- **La vidéo avec musique** : `(scratchpad) motion-fil2/motion-fil2-entiere.mp4`
- **La muette** : `(scratchpad) motion-fil2/motion-fil2-entiere-muette.mp4`
- **La copie pour messagerie** (720 × 1280) : `(scratchpad) motion-fil2/motion-fil2-entiere-messagerie.mp4`
- **La planche** (une vignette par seconde, plus la dernière image) : `(scratchpad) motion-fil2/motion-fil2-entiere-planche.png`
- **Les images pleine taille** :
  - `(scratchpad) motion-fil2/motion-entiere-pleine-011.2s.png`
  - `(scratchpad) motion-fil2/motion-entiere-pleine-014.5s.png`
  - `(scratchpad) motion-fil2/motion-entiere-pleine-019.5s.png`
  - `(scratchpad) motion-fil2/motion-entiere-pleine-021.0s.png`
  - `(scratchpad) motion-fil2/motion-entiere-pleine-027.0s.png`
  - `(scratchpad) motion-fil2/motion-entiere-pleine-030.9s.png` (le milieu du portrait)
  - `(scratchpad) motion-fil2/motion-entiere-pleine-41.633s.png` (la dernière image)
- **Le minutage** (105 événements, relais compris) : `(scratchpad) motion-fil2/motion-fil2-entiere-minutage.json`
- **Les sources** :
  - la page : `(scratchpad) motion-fil2/motion-fil2.html`
  - le rendu par segments : `(scratchpad) motion-fil2/motion-rendre-entiere.js`
  - le mélange : `(scratchpad) motion-fil2/motion-mixer.sh`
  - la mesure du son : `(scratchpad) motion-fil2/motion-son-entiere.py`
  - la planche : `(scratchpad) motion-fil2/motion-planche-entiere.py`

## Le déroulé

- **0 à 10 s** : l'extrait, gardé, avec les changements listés plus bas.
- **10,031 à 11,84 s** : le gros plan chez Mamie.
  - La caméra arrive à 10,631 s.
  - Ses yeux se lèvent vers nous en trois images, de 10,635 à 10,735 s. Un coin de sa bouche remonte, de 10,68 à 10,85 s.
  - L'éclat passe une fois les yeux arrêtés, de 10,745 à 11,045 s. C'est un seul trait fin, au bord haut du verre droit, loin des pupilles.
  - À 11,239 s, elle répond d'un toucher : sa main tape la carte, qui part. Son visage ne bouge pas : la pose tient d'environ 10,85 à 11,99 s, soit plus d'une seconde.
  - Papa et Tonton sont entièrement hors champ.
- **11,842 s** : la caméra recule sur les cinq maisons.
- **Les réponses** : Tonton répond à 12,446 s, l'air innocent, les yeux ailleurs. Papa répond à 13,05 s, le cousin à 13,35 s. Chaque carte « ? » repart vers le téléphone de la fille.
- **13,654 s** : le téléphone vibre.
- **14,257 s** : une réponse sort du téléphone, face cachée, sans nom.
- **Le pari** : à 14,838 s, la fille regarde Tonton, sûre d'elle. À 15,442 s, elle pose la carte chez lui. À 16,045 s, elle hoche la tête.
- **16,649 s** : « 17:59 » paraît en haut. La fille regarde l'heure à 17,253 s.
- **18,46 s** : « 18:00 » roule. La vraie nuit tombe : le fond fonce, toutes les lampes passent à pleine force.
- **19,18 s, la reprise de la guitare** : la carte quitte Tonton et se retourne en volant jusque chez Mamie. Sa face montre Mamie qui fait un clin d'œil.
  - À 19,807 s, Mamie fait elle-même un clin d'œil.
  - À 20,411 s, la caméra cadre la fille et Mamie ensemble ; la fille reste bouche bée.
  - À 21,595 s, elle éclate de rire. Tonton rit à 22,199 s, la fille repart à 22,802 s, le cousin rit à 23,406 s.
- **23,987 s, coupe franche sur le dimanche suivant**, même table : on mange.
  - À 24,29 s, la fille se redresse comme le dimanche d'avant.
  - À 24,59 s, Papa, Tonton et le cousin se raidissent par réflexe, fourchettes en l'air. Mamie pose la sienne.
  - À 25,194 s, Mamie parle la première : « Alors, tu m'as devinée ? ». C'est une bulle tracée à la main, comme la première ; le « ? » se trace à part, de 25,888 à 26,188 s.
  - À 26,401 s, toute la table rit, puis trois reprises d'une personne chacune.
- **28,793 à 32,996 s, le portrait** :
  - le titre « Ton portrait, soir après soir. » ;
  - un seul curseur « La précaution · L'innovation » ;
  - le halo de la fille se resserre en trois soirs, de 80 % à 25 % ;
  - les quatre proches se posent au milieu, leurs halos en une seule bande ;
  - pas de barre du cercle.
- **32,996 s** : les cinq ronds se fondent dans l'anneau du logo maître, posé en image. Le mot entre en volet, de 33,226 à 33,436 s.
- **33,6 s, le relais** : la fin du logo de la version précédente, image par image et inchangée (D-086 point 1, gardée par D-160 point 5).
  - C'est une coupe sèche. Les deux pages y diffèrent de moins de 2 niveaux sur 255 en moyenne (15 au plus, le grain du papier).
  - Un fondu aurait doublé les guillemets, qui s'écartent dès cette image.

## Les points à régler, et ce que j'ai fait

- **La carte « ? » et la réponse sans nom ne se ressemblent pas.**
  - La question est blanche, couchée, et porte un « ? ».
  - La réponse est miel, debout, plus grande, et porte au dos l'anneau du jeu en caramel.
  - Les deux ne sont jamais à l'écran en même temps : toutes les cartes « ? » sont rentrées dans le téléphone avant que la réponse en sorte.
- **« Chacun chez soi » se lit.** Chaque proche a sa pièce, et la fille aussi : un sol à peine plus clair, des murs fins, une fenêtre, de la nuit entre deux pièces. Papa est passé de x 178 à x 160 pour laisser de la place.
- **La mention et l'image remontent.**
  - La mention passe de 1678 à 1528 px, soit de 88 % à 80 % de la hauteur, sur toute la vidéo, extrait compris. Elle est visible dès la première image, jusqu'à la fusion.
  - Toute l'image monte de 150 px avec elle, jusqu'au portrait.
  - La fin du logo n'a pas été remontée : son élément le plus bas, « Fait pour l'iPhone. », est vers 64 %. Dites-moi si « l'image finale avec » voulait dire aussi cette fin.
- **Le regard de Mamie.** Elle nous regarde, un sourcil levé et un seul coin de bouche relevé : elle mijote. Puis elle retourne à sa carte, l'air de rien. Tonton reste suspect par son air innocent quand il répond.
- **La musique.** C'est le morceau choisi (`../musique-porteur-4/upbeat.mp3`), de 86,912 à 128,58 s, sur les 70 temps de sa carte. Ce passage fait tomber la reprise de la guitare à 19,18 s (mesure 9, temps 1) : il convient tel quel.

## Les contrôles

- **Décalage image et musique** : 0,0 ms.
  - Les temps clés tombent sur une attaque à moins de 24 ms : 10,031 ; 19,18 ; 23,987 ; 32,996 et 38,406 s.
  - 24 ms est une seule trame de mesure.
- **Sonie** : −15,9 LUFS, crête à −6,4 dBFS.
- **Le fondu final** :
  - −0,3 dB au dernier coup (38,406 s) ;
  - −6,2 dB une seconde après ;
  - −42,5 dB à 41,4 s ;
  - silence numérique sur la dernière image.
- **Lectures** (règle : signes ÷ 17 + 0,5 s) :

| Texte | Lu | Minimum demandé |
|---|---|---|
| On parle politique ? | 4,87 s | 1,68 s |
| La mention | 33,03 s, depuis 0,00 s | 2,21 s |
| Alors, tu m'as devinée ? | 2,60 s | 1,91 s |
| Ton portrait, soir après soir. | 4,00 s | 2,27 s |
| La précaution · L'innovation | 3,80 s | 2,03 s |

- **Le plus long moment sans geste** : 0,907 s dans la partie neuve (de 17,553 à 18,46 s). Sur la vidéo entière, 0,950 s, dans la fin du logo, qui n'a pas changé.
- **Mise en page** :
  - aucun texte hors des marges ni sous 30 px ;
  - l'heure est à x 416–664 et y 154–266, en 112 px ;
  - aucun rond ne se recouvre le jour ni le soir ; au portrait, ils sont serrés exprès, comme dans la version précédente.
- **Moustache** : contrôlée sur 1268 visages. L'écart le plus petit entre la bouche et la barre est de 4,5 unités, le niveau de l'extrait. La barre dépasse toujours l'écart des yeux d'au moins 11,2 unités.
- **Les autres règles** :
  - un verre par personne ;
  - aucune couleur de camp ;
  - aucun sujet du jour écrit, à aucune image ;
  - les seuls clignements restent les trois de l'extrait, inscrits comme gestes ; aucun n'a été ajouté après.
- **Rien dans le dépôt** de ma part. `git status` montre des fichiers modifiés sous un dossier que je n'ouvre pas ; ils ne sont pas de moi.
- **Aucun identifiant de modèle** dans les fichiers rendus.

**Police manuscrite** (pour Juridique) : `@fontsource/caveat` 6.0.0, fichier `files/caveat-latin-700-normal.woff2`, SHA-256 `0a134599e3c3ed3d04a70e548fa19769ff9373987df03d823abb748f5b108635`. La copie utilisée, `motion-polices/motion-caveat-700.woff2`, a la même empreinte.

## Ce qui change dans l'extrait (0 à 11 s)

- Toute l'image monte de 150 px, et la mention passe à 1528 px.
- Papa passe de x 178 à x 160.
- Le recul de la nuit, vers 9–10 s, finit sur un cadre un peu plus serré (×1,05), centré entre l'heure et la mention.
- Le gros plan de Mamie est refait : plus serré (×2,8) et centré sur elle.
- L'éclat est redessiné en un trait fin et passe une fois les yeux arrêtés.

## Limites

- **Le budget de 90 minutes est dépassé**, d'environ une demi-heure.
- **Je n'ai vu que des images fixes**, environ 70 en tout, jamais la vidéo en mouvement à vitesse réelle. Cohérence et le Vérificateur n'ont encore rien relu.
- **Plusieurs personnes bougent en même temps quand l'histoire le veut** : les trois qui se raidissent à 24,59 s et le rire de la table à 26,401 s. Ailleurs, une personne bouge à la fois.
- **Le petit visage de Mamie sur la carte retournée est petit** : environ 60 px. La révélation se lit surtout par l'endroit où la carte se pose et par le clin d'œil de Mamie.
- **Tonton n'est désigné que par son air innocent.** Le spectateur doit se souvenir du pain qu'il a poussé à 6 s pour comprendre le pari de la fille.
- **Les pièces du soir sont un dessin neuf**, pas encore validé par la Direction artistique. Le mur de la pièce de la fille passe à 6 px du bord de sa table.
- **La fin du logo n'est pas remontée.** J'attends votre avis sur ce point.
- **Le portrait n'a pas l'étiquette « Toi »** de la version précédente, que le brief ne demandait pas.
- **Les lectures ont été mesurées avant mes trois dernières retouches** : la bouche de Papa le dimanche, le cadre du gros plan, l'entrée sans transparence des proches au portrait. Aucune ne touche un texte. Le moment sans geste et la moustache, eux, ont été remesurés après.
- **Les segments intermédiaires sans perte restent dans le dossier** (`motion-seg-A.mkv`, `motion-seg-B.mkv`, `motion-seg-C.mkv`, environ 370 Mo). Ils permettent de réassembler sans tout rendre à nouveau.
