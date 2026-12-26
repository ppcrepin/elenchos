<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo, Pas de politique à table : les dix premières secondes, le rapport du constructeur

L'extrait est rendu : 10,63 s, 319 images à 30 images par seconde, en 1080 × 1920. Il existe en deux versions, avec la musique et muette. Il couvre le déjeuner, le silence gêné, puis le soir où la fille envoie le jeu et où les quatre cartes se posent chez les siens. J'ai regardé deux séries d'images d'essai et je les ai corrigées. J'ai ensuite regardé la planche contact et quatre images clés. Rien n'a été écrit dans le dépôt.

## Les fichiers rendus

- Avec la musique : `(scratchpad) motion-fil2/motion-fil2-musique.mp4` (sonie −16,0 LUFS, crête −5,1 dBFS).
- Muette : `(scratchpad) motion-fil2/motion-fil2-muette.mp4`.
- Copie allégée pour messagerie, muette (720 × 1280) : `(scratchpad) motion-fil2/motion-fil2-messagerie.mp4`.
- Planche contact, une image toutes les 0,5 s, avec mesure et temps : `(scratchpad) motion-fil2/motion-fil2-planche.png`.
- Quatre images clés :
  - `(scratchpad) motion-fil2/motion-fil2-cle-01s.png`
  - `(scratchpad) motion-fil2/motion-fil2-cle-03s.png` (3,5 s)
  - `(scratchpad) motion-fil2/motion-fil2-cle-05s.png` (5,5 s)
  - `(scratchpad) motion-fil2/motion-fil2-cle-10s.png`
  - les quatre côte à côte : `(scratchpad) motion-fil2/motion-fil2-cles.png`
- Le minutage lisible par machine : `(scratchpad) motion-fil2/motion-fil2-minutage.json`.
- Les sources :
  - la page : `(scratchpad) motion-fil2/motion-fil2.html`
  - le rendu : `(scratchpad) motion-fil2/motion-rendre.js`
  - les contrôles image par image : `(scratchpad) motion-fil2/motion-verif.js`
  - le mélange du son : `(scratchpad) motion-fil2/motion-mixer.sh`
  - la vérification du calage : `(scratchpad) motion-fil2/motion-son-calage.py`

## Le départ dans le morceau : 86,912 s, et pourquoi

C'est le même départ que celui de la décision sur la musique (D-152 point 1). J'ai mesuré la sonie à nouveau, finement, par pas de 0,3 s.

- C'est le seul passage calme du morceau, d'environ 85,7 s à 106,05 s. Le calme commence net à 86,9 s, quand les basses retombent.
- La reprise de la guitare, avec le retour franc des basses, tombe à 106,05 s dans le morceau. Avec ce départ, cela fait 19,18 s dans la vidéo, au premier temps de la mesure 9. C'est là que la carte se retourne.
- Après, la phrase se termine proprement et le fondu prévu finit en silence vers 41,7 s. Cela laisse la place au portrait puis à la fin habituelle.

La vérification sur le fichier mélangé :
- le décalage entre la piste et le morceau pris à 86,912 s est de 0,0 ms ;
- chaque temps de la carte tombe à 24 ms ou moins d'une attaque de la guitare ;
- seuls font exception l'image 0 (70 ms) et la mesure 2, temps 1 (46 ms).

La version avec la musique garde le fondu de sortie de 0,6 s du mélangeur d'origine. Ce fondu ne sert qu'à l'extrait.

## Le minutage réel, geste par geste

Les mesures commencent à 0 ; 2,346 ; 4,644 ; 7,036 ; 9,451 et 11,842 s. Un temps dure environ 0,6 s.

| Instant | Mesure, temps | Geste |
|---|---|---|
| 0,00 | M1 T1 | Gros plan sur la fille et Mamie au déjeuner. La fille fait un petit bond, sa mèche rebondit. La bulle se trace (0,35 s). Mamie mange, sa fourchette va et vient au rythme des temps. La mention « Proches et réponses inventés. » est là dès l'image 0. |
| 0,24 | M1 T1 + 0,4 | « On parle politique ? » s'écrit à la main (0,45 s). |
| 0,91 | M1 T2 + 0,5 | La fille se tourne vers Mamie, sourcils levés. |
| 1,21 | M1 T3 | Mamie se fige, fourchette en l'air, bouche en O, sourcils qui sautent au-dessus des lunettes. |
| 1,79 | M1 T4 | La fille attend, toute droite. |
| 2,35 | M2 T1 | La caméra recule sur la table de cinq, tous figés (0,8 s). |
| 2,86 | M2 T2 | Les fourchettes en l'air tremblent deux images. |
| 3,44 | M2 T3 | Les regards fuient, l'un après l'autre. |
| 4,04 | M2 T4 | Tonton, l'air de rien, pousse le pain d'un cran. |
| 4,64 | M3 T1 | Le pain avance encore d'un cran. Mamie lève sa tasse à deux mains ; il ne reste que ses lunettes. |
| 4,95 | M3 T1 + 0,5 | Les sourcils de Tonton montent et descendent deux fois. |
| 5,25 | M3 T2 | Le pain avance d'un troisième cran. |
| 5,55 | M3 T2 + 0,5 | Mamie jette un œil par-dessus sa tasse. |
| 5,85 | M3 T3 | Le pain arrive devant la fille. Elle se dégonfle : mèche, sourcils et bulle retombent. |
| 6,14 | M3 T3 + 0,5 | La main de Tonton se retire. |
| 6,43 | M3 T4 | La bulle rentre dans sa bouche. |
| 6,73 | M3 T4 + 0,5 | Un volet rond part de la fille : c'est le soir (0,6 s). |
| 7,04 | M4 T1 | Seule sous sa lampe, elle soupire. La caméra s'approche lentement. |
| 7,64 | M4 T2 | Une idée : ses sourcils se lèvent, sa mèche se redresse. |
| 7,79 | M4 T2 + 0,25 | Son téléphone paraît entre ses mains. |
| 8,24 | M4 T3 | Elle touche l'écran, une onde part. La caméra recule sur la nuit et les quatre proches chez eux. |
| 8,85 | M4 T4 | Une carte « ? » se pose chez Papa. |
| 9,15 | M4 T4 + 0,5 | Une carte se pose chez le cousin. |
| 9,45 | M5 T1 | Une carte se pose chez Tonton. Ses sourcils sautent, deux images plus tard. |
| 9,74 | M5 T1 + 0,5 | Une carte se pose chez Mamie, la dernière. |
| 10,03 | M5 T2 | Mamie regarde sa carte : un sourcil se lève, un éclat passe sur ses lunettes. La fille sourit. |
| 10,63 | M5 T3 | Fin de l'extrait. |

Chaque carte vole 0,45 s et c'est son arrivée qui tombe sur le temps. Tous les gestes partent sur un temps ou sur un demi-temps.

Les contrôles automatiques passent :
- **la lecture** : « On parle politique ? » demande au moins 1,68 s ; elle se lit entière pendant 5,13 s, de 0,73 s à 5,87 s ;
- **le rythme** : le plus long moment sans début ni fin de geste dure 0,51 s, pour un plafond de 1,0 s ;
- **la mise en page**, vérifiée sur les 319 images : aucun texte hors des marges ; tous font au moins 30 px (la mention 30 px, la bulle de 52 à 95 px) ; aucun rond ne se superpose à un autre.

## Ce que j'ai regardé et corrigé

Première série d'essais, à 0, 1, 3, 6 et 9 s :
- **Les sourcils** avaient l'air en colère, parce que leurs bouts étaient inversés. C'est interdit par la Direction artistique. Ils sont corrigés : la gêne se lit maintenant en sourcils relevés vers le milieu.
- **Les mains et les fourchettes** étaient posées sur les visages (le « monocle » de Tonton). Elles sont maintenant au bord du rond, sur le côté, la fourchette tournée vers l'assiette.
- **La vue large** laissait un vide en haut. J'ai écarté Papa et le cousin vers les coins, rapproché les assiettes du centre et resserré le cadre.
- **Le pain** traversait l'assiette de Tonton. Il suit maintenant une diagonale, poussé par la main de Tonton placée derrière.
- **Le chignon** ressemblait à un beignet collé à la tasse. Il est plus petit, avec deux mèches, et la tasse est déplacée.
- **La mèche** de la fille est agrandie d'environ 1,45 fois.
- **Le contour de la bulle** faisait des dents de scie. Il frémit maintenant lentement, d'environ 1 px, et le tracé change toutes les deux images.
- **La moustache** de Papa est redessinée en brosse.

Deuxième série, à 1,4 ; 4,9 ; 5,6 ; 6,55 ; 6,85 ; 6,95 ; 7,05 ; 7,85 ; 8,35 ; 9,5 et 10,2 s :
- **Le casque du cousin**, posé autour du cou, ne se lisait pas vu de dessus. Il est maintenant sur la tête, arceau et écouteurs visibles. C'est un écart volontaire au signe prévu (« casque autour du cou »).
- **Le volet du soir** suivait la caméra et coupait la mention en deux. Il est découpé sur un calque fixe, et la mention ne se dédouble plus.
- **Les mains du téléphone** glissaient depuis le vide. Elles paraissent maintenant avec lui.
- **Chez soi, le soir**, chaque proche a désormais une petite table sous une lampe plus franche. Les signes (mèche, chignon, casque) passent en clair sur le fond sombre.

Sur la planche contact et les quatre images clés, il ne reste aucun défaut bloquant. On voit dans l'ordre :
- de 0 à 2 s, la question et Mamie qui se fige ;
- de 3 à 6 s, la table entière, gênée, le pain qui avance et Mamie derrière sa tasse ;
- à 7 s, le volet ;
- de 8 à 10 s, la fille seule, le téléphone, les quatre cartes posées.

## Ce que je n'ai pas pu faire

- **Écouter.** Le calage sur la musique est vérifié par la mesure (corrélation et attaques), pas à l'oreille.
- **Les fourchettes « en l'air ».** Vue de dessus, on comprend le figement par l'arrêt de tout et les visages. On ne le comprend pas par la hauteur des fourchettes : à juger par le porteur.
- **La malice de Mamie à 10 s.** Le sourcil levé et l'éclat sur les lunettes sont discrets à cette taille (ronds de 132 px dans la vue du soir). Le sourire et l'onde se lisent, le sourcil à peine.
- **La tasse à 1 s.** Dans le gros plan, la tasse de Mamie est à moitié cachée par la bulle. C'est mineur, mais pas retouché.
- **Les relectures.** Ni la relecture de Cohérence ni celle du Vérificateur n'ont été faites. Ce n'est pas mon rôle ici.
- **Le temps passé.** Je n'ai pas chronométré la session ; elle a probablement dépassé les 75 minutes visées.

## Pour la suite : le plan seconde par seconde de la vidéo entière

Ce plan suit le déroulé « Seconde par seconde, 2 », recalé sur la carte des mesures. Mesures suivantes : M6 11,84 ; M7 14,26 ; M8 16,65 ; M9 19,18 ; M10 21,59 ; M11 23,99 ; M12 26,40 ; M13 28,79 ; M14 31,21 ; M15 33,60 ; M16 35,99 ; M17 38,41 ; M18 40,80.

| Instant | Mesure | Ce qui se passe |
|---|---|---|
| 0 → 10,6 s | M1 à M5 T3 | Cet extrait. |
| 10,6 → 11,8 s | fin de M5 | Gros plan chez Mamie, sous sa lampe : elle lit sa carte. |
| 11,84 s | M6 T1 | Mamie répond d'un toucher ; une onde part. Elle est la seule à répondre à l'écran, comme l'a demandé la relecture UX. |
| 11,84 → 14,26 s | M6 | Retour chez la fille, son téléphone. |
| 14,26 s | M7 T1 | Une réponse arrive chez elle, sans nom. |
| 14,26 → 16,65 s | M7 | Elle hésite entre les ronds, puis pose la réponse sous Tonton, sûre d'elle. |
| 16,65 → 19,18 s | M8 | L'horloge : 17:59 roule vers 18:00, sur les quatre temps. |
| 19,18 s | M9 T1, la reprise | La carte se retourne sur Mamie, avec un clin d'œil. |
| 19,8 → 21,0 s | M9 | La fille reste bouche bée, puis rit. |
| 21,59 → 23,99 s | M10 | Volet retour vers le jour. |
| 23,99 s | M11 T1 | Le dimanche suivant, même table. Bulle de Mamie : « Alors, tu m'as devinée ? » (27 signes ; elle doit rester lisible au moins 2,1 s). |
| 26,40 s | M12 T1 | La table rit ; les sourcils de Tonton font leur numéro. |
| 28,79 → 33,0 s | M13 et M14 | La table sort et le portrait prend sa place, comme le prévoit le point 5 de la décision sur la vidéo (D-152). « Ton portrait, soir après soir. » (29 signes ; au moins 2,2 s). Un seul curseur, « La précaution · L'innovation », tous au milieu. |
| 33,0 → 41,7 s | M14 T4 à M18 | La fin habituelle (D-086) : le logo se pose à 33,60 s, puis ἔλεγχος, le sens, « Fait pour l'iPhone. ». La musique s'éteint vers 41,7 s. |

Durée estimée de la vidéo entière : **environ 41,7 s**.

## Limites

- **Les images.** Je n'ai vu que des images fixes (une toutes les 0,5 s, plus une vingtaine d'essais), jamais la vidéo en mouvement. Une saccade entre deux images regardées reste possible.
- **Le son.** Il n'a pas été écouté. Le calage repose sur la carte des temps et sur la mesure.
- **Le dessin vu de dessus.** Le figement des fourchettes et la malice de Mamie à petite taille se lisent moins bien qu'en vue de face. Le porteur peut trouver que ces deux moments manquent de force.
- **Le casque du cousin.** Il est sur la tête et non autour du cou. C'est un écart au signe prévu par la Direction artistique, fait pour la lisibilité.
- **Mon regard.** Les corrections viennent de mon seul regard. Ni Cohérence ni le Vérificateur n'ont relu.
- **Le dépôt.** Je n'y ai rien écrit. `git status` y montre `docs/decisions.md` modifié et un fichier `docs/etape-6/rapports/d164-textes-verificateur.md` non suivi : ces deux changements ne viennent pas de moi. Aucun identifiant de modèle n'apparaît dans mes fichiers.
