<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vidéo des loyers : corrections de Cohérence appliquées

Les corrections de Cohérence et les suites de la troisième passe de fidélité sont appliquées. La vidéo est refaite, au même endroit et avec la même musique. Le commit `28c8c51`, « travaux en cours, non relus », est poussé sur la branche de travail puis sur `main`, en avance rapide, sans refus. Il ne contient que mes trois fichiers. D'autres fichiers modifiés dans l'arbre de travail ne sont pas à moi : je n'y ai pas touché.

## Ce qui a changé à l'écran

**1. La mention du scrutin dit l'issue (correction 2).** Sur les plans du texte, de 5,5 à 21 s, elle tient en deux lignes :
- « Adopté définitivement le 19 novembre 2026 · Scrutin n° 10062 »
- « Source : Assemblée nationale »

Elle ne déborde pas : la ligne la plus large fait 848 px sur 952 disponibles, et elle passe à 32 px au-dessus des légendes. Pour 88 signes, il faut 5,7 s de lecture ; elle reste 15,5 s. « Adopté définitivement » vient des données du vote, et l'outil s'arrête si le vote n'est pas une adoption définitive.

**2. « Proches et réponses inventés. » couvre les plans de « Toi » (correction 8).**
- **Début** : l'étiquette entre en fondu de 200 ms quand « Toi » touche « Favorable », à 9,67 s, et non 5,5 s. Le téléphone paraît à 5,5 s, mais le choix ne vient qu'à 9,67 s. Avant, sur le premier plan du texte, elle reste cachée, comme vous l'aviez permis.
- **Durée** : elle reste jusqu'à la fin des plans du cercle, puis part avec le téléphone à 50,0 s.
- **Entre les deux téléphones** : elle reste aussi sur le portrait (curseur vers « État ») et sur la table du lendemain. Pour cela, elle a son propre calque. Elle reste donc posée à sa place, sans suivre le téléphone quand il sort puis remonte.
- **Placement** : inchangé, en haut à droite (x 681–1040, y 380–484).
- **Gêne avec la mention** : aucune. Il y a 208 px entre les deux et le contrôle l'a vérifié. L'étiquette n'a pas été décalée.
- **Gêne avec la table** : aucune. Le rond de Hugo est à 69 px en largeur et 24 px en hauteur.

**3. Les lignes 2 et 3, et les raisons 1 et 4**, sont gardées telles quelles, « dès » compris, comme la fidélité le recommande.

## La fiche (`docs/etape-6/video-loyers-fiche.md`)

- **Corrections 3, 4, 5 et 7 de Cohérence** : appliquées mot pour mot, sauf deux mises à jour de fait.
  - **Correction 4** : la raison 4 est maintenant écrite comme « rangée à l'aveugle du côté « le privé », « probable », alors que la fiche la classe sans pôle ».
  - **Correction 3** : la phrase « pas encore relu » est devenue fausse depuis les nouvelles passes. Je l'ai remplacée par le constat des relectures faites, et par ce qu'il reste de la lecture à l'aveugle : la ligne 3 est la plus obscure, la clarté est notée 3,5 sur 5, et les raisons 3 et 4 sont les plus proches.
- **Correction 1** : j'ai gardé ses deux premières phrases mot pour mot. J'ai mis votre phrase à la place des trois dernières : « L'écran ne porte que… », « L'issue du vote n'est dite nulle part » et « Dit au porteur ; à confirmer par Juridique… ». À la lettre, ne remplacer que la dernière aurait laissé « nulle part » juste avant « L'issue est dite dans la mention », et cité l'ancienne mention. Conséquence : « à confirmer par Juridique » disparaît de cette puce. La mention adaptée reste dite « à confirmer par Juridique » dans la partie 1, par la correction 7.
- **Partie 1** : la nouvelle mention est inscrite, avec le temps de présence de l'étiquette. Les temps de lecture de la partie 7 sont mis à jour.
- **Partie 2, limite de la ligne 3, allégée** :
  - l'article 1496 ter est lu dans sa rédaction de 2019 ;
  - aucune limite de territoire ni d'exception pour le parc social n'y figure ;
  - le droit en vigueur reste non lu ;
  - l'outre-mer à fiscalité propre repose sur la mémoire du vérificateur.

  Les appuis citent maintenant l'article (« sont tenus de déclarer ») et la loi n° 2026-1072 du 21 novembre 2026, nommée aussi en partie 6. La variante « à partir de 2027 » est marquée « non retenue ».
- **Partie 8** : les trois relectures de la version finale sont inscrites, avec leurs rapports (Cohérence, fidélité 3, lecture à l'aveugle 3).
- **Registre** : les deux nuances de la fidélité sur Valérie Létard sont ajoutées. Elle parle des soixante-dix villes en zone tendue, et elle demande une « disposition intermédiaire ».
- Le titre « arrêtée » est gardé.

## La vidéo

- **Fichier** : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video-loyers/elenchos-decouverte-loyers.mp4`
- **Durée** : 61,80 s, soit 1 854 images, en 1080 × 1920. Le son est à -16,0 LUFS.
- **Musique** : le même montage Lumen (empreinte md5 inchangée, `ae6d2a1a…`).
- **Taille** : 8,7 Mo, donc non commitée.

**Trois images clés**, dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video-loyers/images/` :
- **8 s** (`video-8.png`) : la mention en deux lignes en haut, puis « Chaque jour, un vrai texte de l'Assemblée. », puis le texte et ses trois lignes dans le téléphone. Pas d'étiquette.
- **15 s** (`video-15.png`) : la même mention, puis « Tu donnes ton avis, et ta raison. ». L'étiquette « Proches et réponses / inventés. » est en haut à droite. L'écran Raison montre la raison 1 choisie et « Ton avis : Favorable ».
- **33 s** (`video-33.png`) : plus de mention, l'étiquette en place, et les trois cartes de Deviner, entières.

## Contrôles

- `tsc` passe dans les deux configurations.
- `controle` passe : « Contrôle : OK ». Sortie : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video-loyers/controle.txt`.
- Les 12 écrans sont capturés.
- `rendre.ts --controler` ne signale ni débordement ni « TROP PRÈS ».
- Aucun nom de député dans les écrans ni dans l'outil.
- Rien n'a été ouvert sous `a-ne-pas-ouvrir`.

## Limites

- **Personne n'a relu cette version.** Elle n'a été ni écoutée ni vue en entier par un relecteur.
- **L'étiquette posée seule** au-dessus du portrait et de la table, sans téléphone dessous, est un placement nouveau. La Direction artistique et l'UX doivent le valider.
- **Juridique doit encore confirmer** les mentions adaptées :
  - la mention 1 est remplacée par les lignes de l'application ;
  - la mention 2 passe aux plans du texte et dit maintenant l'issue.
- **Le journal n'est pas à jour** : l'entrée demandée par Cohérence (correction 6 : le curseur « État · Privé », pas de plan du vote) n'est pas inscrite. Ce n'était pas dans mes consignes.
