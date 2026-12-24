<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Le vote sur le plus petit iPhone, et la phrase de l'essai de l'alerte : l'avis d'UX

## 1. Le vote en 320 × 568 : je recommande a, élargi à toute la taille

**Ma recommandation : a.** Le 320 × 568 se nomme comme une limite, pour la taille entière et pas pour ce seul écran. La règle : sous le plancher, le défilement de secours reste, et le bouton principal est toujours visible. C'est la logique que D-112 point 3 applique déjà au texte agrandi. C'est aussi ce que dit déjà le commentaire du harnais (« plus petit que le plancher de D-112, il peut défiler en secours », `rapports/garde-fou-d112-construit.md`, l. 117).

**Pourquoi a :**
- **Le cas est très rare.** Il faut trois conditions en même temps : un titre de texte sur deux lignes, un nom de cercle assez long pour passer sur deux lignes, et au moins quatre positions différentes dans le cercle (la légende passe alors sur deux lignes, D-130 point 1). Il faut en plus le seul iPhone en 320 qui fait tourner l'app : le SE de 2016 (version minimale iOS 15.0, `rapports/svh-frontend.md`).
- **Le dommage est faible.** Le bouton reste visible. La barre, le mot sous le trait et la phrase « Ton cercle… » restent visibles. Seul le bas de la légende est coupé, et un texte coupé au bord invite à faire glisser du doigt.
- **Serrer ne rend pas l'écran solide.** Le premier et le troisième écran du même cas n'ont que 3 px libres. La mesure est faite dans Chromium : sur un vrai iPhone, une ligne qui se coupe autrement suffit à refaire défiler l'écran.
- **L'écran du vote n'est sans doute pas le seul.** Le lot 3 et le lot A n'ont rien mesuré en 320 × 568 (`lot3-construit.md`, `lot-a-aujourdhui-construit.md`). Des écrans qui ont peu de marge en 375 × 667 en perdraient 99 px de plus en hauteur. C'est une hypothèse, pas une mesure. Si elle est vraie, serrer ce seul cas ne tiendrait pas la promesse en 320.

**Pourquoi pas b, piste par piste :**
- **Le nom du cercle coupé sur une ligne : non.** C'est la seule information nouvelle de cet écran. Deux cercles peuvent commencer pareil (« Famille Martin côté papa » et « Famille Martin côté maman »), et le repère « cercle 2 sur 2 » doit rester entier. Le gain, une ligne d'étiquette en petit corps, couvre à peine les 18 px.
- **Réduire un écart : non.** Les écarts sont déjà resserrés sous 660 px de haut : l'écart le plus court y est de 6 px, entre la frise et le bandeau. Un nouveau palier sous 600 px toucherait tous les écrans du jeu en 320, qu'il faudrait remesurer. Retirer 18 px à des écarts déjà serrés brouillerait la séparation entre le bloc du texte et le bloc du cercle.
- **Si l'équipe veut quand même zéro défilement**, voici la seule coupe que je défendrais. Sur les écrans de cercle après le premier, et sous 600 px de haut seulement, le titre du texte passe sur une ligne avec « … ». C'est une information répétée, que le joueur vient de lire sur l'écran d'avant, et le jeu coupe déjà un titre trop long par « … » ailleurs (D-116). On gagne une ligne de titre, sans doute plus que 18 px, mais c'est à mesurer. Il resterait environ 6 px de marge, donc la même fragilité sur un vrai iPhone.

**Ligne pour le porteur**, à mettre dans les limites du message où partiront les exceptions qui restent dues à D-112 (le texte agrandi, `/confidentialite`), et pas en QCM à part :
> « Sur le plus petit iPhone, le SE de 2016, un écran peut encore défiler un peu dans de rares cas. Le bouton reste toujours visible. Les iPhone plus récents ne sont pas concernés. »

Ce « peut » reste vrai, quoi que donnent les autres écrans.

**La croix, à 4 à 6 px d'un titre sur deux lignes : pas de problème pour le doigt.** L'espace qui compte au toucher est celui entre deux zones qu'on touche. Le titre n'en est pas une. Les points de la frise, eux, sont à plus de 60 px de la croix. Deux choses à vérifier sur une capture :
- **La zone de toucher de la croix** doit faire au moins 44 × 44. Si les 4 px sont mesurés depuis le dessin de la croix et non depuis sa zone, cette zone couvre le haut du titre : un toucher sur le titre fermerait la révélation. C'est rare, et sans gravité.
- **Le seul vrai défaut est en 320, quand le corps défile de 18 px.** Si la croix est posée par-dessus un corps qui défile, le titre remonte de 14 px sous elle, et le texte et la croix se chevauchent. Il faut que la croix soit dans un en-tête qui ne défile pas et qui a le fond de l'écran : c'était ma condition 5 du 24 décembre (`rapports/avis-du-cercle-barre-ux.md`, partie 4). À vérifier sur l'écran construit.
- Ailleurs, l'écart de 4 à 6 px est seulement serré à l'œil. Je ne le changerais pas.

## 2. La phrase de l'essai de l'alerte

**Clarté : 4 sur 10.** Le porteur comprend que rien n'est parti. Il ne comprend ni pourquoi, ni quoi faire, alors qu'il a déjà lancé la ligne chez Scalingo.

**Ce qui ne va pas :**
- **« Lancez-le là où tourne le serveur »** ne lui dit rien de faisable. Pour lui, il est déjà chez Scalingo. Il relancera la même ligne, et tombera sur la même phrase.
- **Cette phrase ne peut presque lui venir que d'un défaut de l'outil.** D'après le rapport (partie 5, remarque 5), le réglage et le compte se vérifient d'abord. La phrase suppose donc que l'outil a lu `ALERTE_PORTEUR` et trouvé le compte dans la vraie base, ce qui n'est possible que chez Scalingo. C'est une déduction de ma part, à confirmer par Back-end. Si elle est juste, la phrase doit lui dire que ce n'est pas sa faute.
- **« les réglages pour envoyer un message sont là »** : dans son guide, « le réglage », c'est `ALERTE_PORTEUR`. Il lira « mon réglage est là », alors que la phrase parle d'autres clés, qui ne le regardent pas.
- **« l'hébergeur »** : le guide dit toujours « Scalingo ».
- **Le risque principal :** les deux autres phrases qui commencent par « Essai impossible » renvoient à « refaites les parties 1 et 2 un autre matin » (guide, l. 80). S'il les rapproche, il refait son réglage et redémarre le serveur pour rien.
- **Les apostrophes :** les autres phrases de l'outil utilisent l'apostrophe courbe (’). Celle-ci a l'apostrophe droite. Il faut l'aligner.

**Ma version :**
> « Essai impossible : l’outil n’a pas reconnu Scalingo. Le réglage ALERTE_PORTEUR est bon. Rien n’a été envoyé. Écrivez à l’équipe : « Scalingo pas reconnu. » »

- « n’a pas reconnu Scalingo » est vrai dans les deux cas : un outil lancé ailleurs, ou un outil chez Scalingo qui ne s'y reconnaît pas. Un développeur qui la lit sur sa machine comprend aussi.
- « Le réglage ALERTE_PORTEUR est bon » empêche de refaire la matinée. Cette phrase n'est vraie que si l'ordre des vérifications reste celui du rapport.
- Le message à recopier est court et fixe : il ne recopie pas une longue phrase à la main, et l'équipe sait tout de suite de quoi il s'agit.

**Entrée à ajouter au guide**, section « Si l'essai bloque », juste après la ligne « Pour ces deux phrases… », pour que ce renvoi garde son sens :
> - **« Essai impossible : l’outil n’a pas reconnu Scalingo. … »** Votre réglage est bon : ne le refaites pas. Le défaut est de notre côté. Écrivez-nous : « Scalingo pas reconnu. » Ne relancez pas l'essai avant notre réponse.

## Décisions touchées

- **D-112** : rien n'est modifié. Le plancher du point 1 est tenu, et le point 3 est appliqué par analogie au 320 × 568 (défilement de secours, bouton visible). La ligne au porteur respecte ses mots, « je veux qu'il n'ait pas à défiler », sans en faire une question.
- **D-116** : touché seulement si l'équipe choisit la coupe de repli (titre du texte sur une ligne à partir du deuxième cercle, sous 600 px de haut). C'est un écart à la maquette 2.7d (D-014), à dire.
- **Guide de l'alerte** : une entrée s'ajoute. Ni D-126 point 8 ni les autres phrases ne changent.

## Limites

- Je n'ai lu ni le code de l'outil de l'alerte, ni la feuille de style. Deux points en dépendent : que le réglage et le compte soient vérifiés avant Scalingo (à confirmer par Back-end), et la hauteur réelle d'une ligne de titre, pour la coupe de repli.
- « D'autres écrans défilent sans doute en 320 » est une hypothèse. Un passage du garde-fou en 320 × 568 sur tous les écrans, dans Chromium, la confirmerait ou l'écarterait. Sans ce passage, la ligne au porteur reste vraie grâce à son « peut ».
- Je ne sais pas si un proche de l'essai a un iPhone SE de 2016. Si c'est le cas, la balance change : pour ce joueur-là, on serre.
- Aucune mesure n'est faite sur un vrai iPhone : tout vient de Chromium.
- À tester avec de vraies personnes, sur un SE de 2016 si on en trouve un : la légende coupée au bord donne-t-elle envie de faire glisser l'écran, ou passe-t-elle inaperçue ? Avec la phrase de l'outil, à quelqu'un qui découvre le guide : « Que fais-tu maintenant ? » Il faut qu'il réponde qu'il écrit à l'équipe, et pas qu'il refait son réglage.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, faute de temps. J'ai lu D-112, D-114, D-116 point 2 h, D-118 point 6 f et D-128 à D-137.

Fichiers lus : `docs/etape-6/rapports/integration3-partie2-construit.md`, `docs/etape-6/sortie/alerte-du-nettoyage.md`, `docs/decisions.md` (extraits), `docs/etape-6/rapports/avis-du-cercle-barre-ux.md`, `docs/etape-6/rapports/avis-cercle-cinq-nuances-maquettes-ux.md`.
