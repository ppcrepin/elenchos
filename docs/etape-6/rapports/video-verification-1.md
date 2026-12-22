<!-- Rapport du Vérificateur sur le scénario et la charte de la vidéo, recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

## VERDICT : À reprendre, sur un périmètre étroit

Le scénario et la charte sont bons séparément, mais ils ont été écrits en parallèle et ne décrivent pas la même vidéo. La colonne vertébrale du scénario (la table, les cartes face cachée) n'a aucune spécification visuelle, et plusieurs règles de la charte interdisent ce que le scénario demande. Il faut une passe commune UX + Direction artistique, qui rende un seul découpage de fabrication. Rien n'est à jeter et rien ne doit être codé avant.

## NOTE DE CLARTÉ POUR UN NOVICE : 7/10 en l'état, environ 8,5 atteignable

Le fil (répondre, deviner le lendemain, 18h) se suit, et la promesse arrive au bon moment, après la démonstration. Trois choses coûtent des points : les mots du cœur du jeu sont dans le téléphone à 28-32 px, les plans 4 et 6 sont surchargés, et le moment fort n'a pas assez de temps.

Documents vérifiés :
- `/home/user/elenchos/docs/etape-6/rapports/video-scenario.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-charte-visuelle.md`

Je n'ai rien ouvert sous `jeu/textes/a-ne-pas-ouvrir/` ni `docs/essai/`. Je n'ai pas ouvert le détail de `maquettes-finales.html` (seulement un comptage des prénoms) : l'écran verrouillé 2.6 n'est donc pas contrôlé.

## CORRECTIONS, de la plus importante à la moins importante

### Bloquantes (à trancher par UX et la Direction artistique ensemble)

**1. Charte, « Le principe » et parties 4 à 6 : la table n'existe pas dans la charte.**
- Problème : la charte ne connaît que deux sortes de plans (pleins, téléphone). Le scénario repose sur une table vue de dessus aux plans 1, 2, 5, 6, 8 et 11, avec ronds, prénoms, cartes face cachée, mélange et « Toi ».
- Correction : la Direction artistique ajoute une troisième sorte, les « plans table », et spécifie :
  - la taille des ronds et des prénoms (40 px au moins) ;
  - la forme de la carte face cachée ;
  - le rond de « Toi » (vide, ou avec initiale) ;
  - les positions en pixels.
- Le téléphone (y de 400 à 1840) et la table ne tiennent pas ensemble dans le cadre. Je recommande de ne jamais les montrer ensemble : fin du plan 4, la réponse se plie en carte, le téléphone sort, la table revient avec la carte déjà devant « Toi ».
- Lignes de la charte à amender : « Entrée du téléphone (une fois) » devient deux fois, et « Aucun glissement de plus de 48 px » ne vaut plus pour les cartes de la table.

**2. Plans 2, 8, 11 et 12 contre la charte, parties 1, 5 et 6 : la lampe.**
- Problème : le scénario met un halo au plan 2 (de jour), des ronds qui « s'éclairent » au plan 8, un halo sur la table au plan 11. La charte dit « une seule lumière », « rien d'autre », « elle ne déborde pas autour du téléphone », fond « toujours un aplat ». Le miel sur le lin fait 1,6:1 : un halo de jour serait presque invisible. Montrer la lumière avant le plan 9 affaiblit le seul moment fort.
- Correction : la lampe s'allume une seule fois, au plan 9, et jamais avant.
  - Plan 2 : « Un halo de lampe se dessine autour des quatre » devient « Un filet fin relie les quatre ronds : c'est le cercle » (forme à dessiner par la Direction artistique).
  - Plan 8 : supprimer « À la table, les ronds […] s'éclairent ». Le plan ne montre que le téléphone ; la légende porte « le cercle ».
  - Plan 11 : la charte autorise la même lueur sur la table du soir. Remplacer « elle ne déborde pas autour du téléphone » par « tant que le téléphone est à l'écran, elle reste dans l'écran ; au plan 11, la même lueur éclaire la table ».

**3. Plans 6, 7 et 9 contre la charte, partie 2 (« Minimums ») : le cœur du jeu est trop petit.**
- Problème : les textes marqués « à lire » dans le téléphone sont à 28-32 px, soit 10 à 11,5 points sur un iPhone, avant la recompression. La raison de la carte est à 28 px italique, sous le minimum de 30 px de la charte elle-même. Dans la 1.0, « Ton pari : Hugo. » est en petit texte (`jeu/public/ecrans/revelation.js`, `small`), donc 28 px. « À qui sont ces réponses ? » et « Ça alors ! » sont à 32 px.
- Correction : dans la charte, « tout texte à lire dans le téléphone : 30 px au moins » devient « 44 px au moins ». Ces quatre éléments sont composés à 44 px, comme quatrième réglage propre à la vidéo. Sinon, la Direction artistique sort la carte du téléphone et la compose en grand.
- Le seuil de 44 px est mon estimation : il se valide sur l'iPhone du porteur, dans la messagerie.
- Plan 6, légende : « Le lendemain, tu devines. » devient « Le lendemain, tu devines qui a dit quoi. » (8 mots). La version actuelle laisse deviner quoi à un texte de 32 px.

**4. Plans 4, 6 et 9 contre la charte, partie 5 : durées infaisables.**
- Problème : avec « une seule chose bouge à la fois » et « 1,2 s après chaque changement », le plan 4 (deux touchers, « Suivant », changement d'écran, un toucher, « Valider », pliage) demande environ 7 s, pas 5. Le plan 6 (glisser, mélanger, entrer, téléphone qui monte, lecture) demande environ 6 s, pas 4,5. La signature de la charte dure au moins 5,8 s, hors lecture de « Ton pari », pour un plan 9 de 5 s.
- Correction, nouveau minutage :

| Plan | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Durée (s) | 4,5 | 5 | 7 | 7 | 3 | 6 | 6 | 5 | 7 | coupé | 3,5 | 7,5 | 4,5 |

Total : 66 s. Le moment fort tombe vers 0:44-0:51, aux deux tiers : c'est le bon endroit.

**5. Plan 10 : à couper.**
- Problème : c'est le seul plan qui affirme un fait faux sur la vraie Assemblée (« Texte rejeté. Le 12 novembre 2025. »), lisible sur pause. Il prend 3,5 s juste après le moment fort. Son cadrage « sans l'avis du cercle » est impossible dans un téléphone fixe : l'avis est sur la même carte que le vote, et la 1.0 l'afficherait avec quatre réponses (`produit.md`, règle 10). L'UX le désigne lui-même comme premier plan à couper.
- Correction : supprimer le plan 10 et retirer le plan 10 de la liste de l'étiquette.
- Conséquence assumée : la vidéo ne dit plus qu'on apprend le vote ; il reste dans la notification du plan 8, en décor.

**6. Charte, partie 5 (signature) et partie 4 : noms et source des écrans.**
- Problème : la charte écrit « Ton pari : Paul. » et « C'était Hugo. », et demande « seulement les textes fictifs des maquettes ». Le scénario dit Hugo puis Inès, avec le texte T01 de `/home/user/elenchos/jeu/textes/exemple.json`.
- Correction dans la charte :
  - « Ton pari : Hugo. », « C'était Inès. », le rond retourné montre « I » ;
  - « un texte du lot du jeu : seulement le texte T01 du lot d'exemple » ;
  - source des écrans : `jeu/public/` (`style.css`, `textes/*.js`) ; la maquette 2.6 pour l'écran verrouillé seulement.
- L'ordre réel est confirmé dans `revelation.js` : « C'était Inès. » en grand, puis « Ça alors ! ».

### Importantes

**7. Plan 7 contre la charte, parties 4 et 5.**
- Problème : « le doigt hésite » contredit « ni main, ni doigt ». « Zoom sur la carte 1 » contredit « pas de zoom sur du texte », et cache la carte 2 où Hugo doit se griser. La « bulle de pensée » n'a aucune spécification ; mal dessinée, elle ferait amateur.
- Correction : pas de zoom, pas de doigt, pas de bulle. « Hugo, sûrement. » passe dans la zone des légendes, entre guillemets, à 64 px. L'anneau de toucher se pose sur Hugo, une seule fois, sans hésitation.

**8. Plan 13 : « Bientôt sur l'App Store ».**
- Problème : D-075 dit que la date n'est pas un engagement et qu'Apple peut refuser. Rien ne dit qu'un proche sur Android ne pourra pas jouer (D-054, D-083). La Direction artistique l'avait signalé (doute 6) et l'UX n'a pas tranché.
- Correction : « Bientôt sur iPhone. » C'est vrai par TestFlight comme par l'App Store, et cela prévient les proches sur Android.

**9. Zones sûres : deux règles différentes.**
- Problème : le scénario dit 200 px en haut et 300 px en bas ; la charte dit de y = 120 à y = 1800, avec des légendes dès y = 120.
- Correction, une seule règle : « Texte à lire entre y = 120 et y = 1620. Sous 1620, seulement du décor et des boutons. » La borne haute de 120 est une hypothèse, à tester sur l'iPhone du porteur avant l'envoi.

**10. Palette de la fin et heures.**
- Problème : le scénario garde le soir jusqu'à la fin. La charte l'arrête « à la fin de la révélation » et met la promesse en « brou ». Elle donne « 08:10 » en partie 4 et « 08:12 » en partie 5, et rien ne marque le changement de jour. « La lumière change : c'est le lendemain matin » est impossible sur un aplat lin.
- Correction :
  - soir du plan 8 jusqu'à la dernière image ;
  - promesse en lin du soir (ou étain du soir, puis lin du soir), logo version soir ;
  - supprimer « La lumière change » ;
  - barre d'état : plans 3 et 4 « 12:30 », plans 6 et 7 « 08:10 », plans 8 et 9 « 18:00 ».

**11. Première image.**
- Problème : le scénario veut le texte visible dès l'image 0 ; la charte fait entrer tout sous-titre en fondu de 500 ms.
- Correction : ajouter à la charte « Exception : l'image 0 est déjà composée (accroche et premier rond) ; aucun fondu d'ouverture. »

**12. Étiquette « Exemple inventé ».**
- Problème : aucune spécification dans la charte, qui dit par ailleurs « on n'ajoute rien, pas de badge ».
- Correction : la Direction artistique la dessine (forme, place fixe sur le bord du téléphone, hors de la pastille, version jour et soir, Alegreya Sans 700 à 40 px) et l'inscrit comme élément hors interface. Plans 3, 4, 6, 7 et 9.

### Mineures

**13. Coupes de ligne.** La charte donne environ 26 signes par ligne à 64 px ; deux légendes font 52 signes, à la limite. Les fixer à la main :
- « Un jeu, avec ton cercle : / famille ou amis. » (retirer « quotidien », redit par « Chaque jour » au plan 3) ;
- « Chaque jour, un vrai texte / de l'Assemblée nationale. » ;
- « À 18h, le cercle découvre / qui avait dit quoi. » ;
- promesse à 80 px sur cinq lignes, pas trois : « Le jeu ne demande pas / ce que tu penses. » puis « Il demande qui, / dans ton cercle, / a pensé ça. »

**14. Plan 13, « la promesse, qui se réduit ».** Une réduction par transformation floute le texte. La promesse sort en fondu, puis revient recomposée sous le logo en Alegreya Sans 400 à 40 px, sur deux lignes.

**15. Repère, en-tête, onglets.** Dans un téléphone au cadre fixe, « cadrer sous le repère » ne veut rien dire. Écrire : « Les écrans sont dessinés sans l'en-tête, sans le repère et sans la barre d'onglets ; rien d'autre n'est retiré. » Garder « Changer ma position » sur l'écran de la raison : il est dans la 1.0.

**16. Rond de la révélation.** À 176 px, il fait 2,75 fois celui du jeu, pas le double. L'ajouter aux réglages propres à la vidéo.

**17. Prénoms.** Dire au porteur, en une ligne à la livraison, que Marie, Hugo et Inès sont inventés, et qu'on les change si un proche porte l'un d'eux.

## Les huit contrôles, en bref

1. **Exactitude** : les mots cités sont ceux de `commun.js`, `repondre.js`, `deviner.js`, `revelation.js` et `accueil.js`, et les valeurs de `style.css` citées par la charte sont justes. Écarts : points 5, 6 et 16.
2. **Décisions modifiées** : aucune. D-002, D-012, D-014, D-050, D-054, D-075 et D-076 sont respectées.
3. **Écarté réintroduit** : rien.
4. **Lignes rouges** : rien. Aucun chiffre, aucun classement, aucun désaccord mis en scène. Couper l'avis du cercle est une interprétation raisonnable.
5. **Sur-promesses** : point 8 seulement. Le portrait est bien absent.
6. **Clarté** : points 3, 4 et 7.
7. **Format** : rien à signaler. Aucune question de fond pour le porteur.
8. **Niveau et circuit** : Game design n'a pas relu. J'ai contrôlé moi-même les règles 6 à 10 (trois cartes, une par personne, carte à raison cachée en dernier, jamais la sienne) : c'est fidèle. Ce qui manque pour le niveau visé est le découpage unique.

## Neutralité et sécurité

Rien à signaler au-delà du point 5. Sujet neutre, aucun nom de député ni de groupe, aucun texte du vrai lot, aucune couleur par position. Je suis l'UX sur le mot « sondage » : ne pas l'écrire.

## À fixer avant de coder

Un seul document de fabrication, plan par plan, contenant :
- les coordonnées ;
- la chronologie à l'image près ;
- les coupes de ligne ;
- l'heure de la barre d'état ;
- la palette ;
- la présence de l'étiquette.

Avant toute animation, une image fixe des trois écrans les plus denses (Répondre, la raison, Deviner) à l'échelle double, dans 672 × 1412 px. J'estime Répondre à environ 1 380 px de haut sans les onglets, donc à la limite. Si cela déborde, on retire du décor ; on ne réduit pas le texte.

## À vérifier sur les images rendues

1. Image 0 : accroche lisible, polices Alegreya (pas Georgia), aucun fondu.
2. Chaque écran du téléphone comparé mot pour mot à la 1.0 ; aucun texte coupé ni débordant ; retours à la ligne propres.
3. Lecture réelle sur un iPhone, dans WhatsApp et iMessage, après recompression : les quatre textes à 44 px, les doubles filets, l'étiquette. Rien à lire sous les commandes du lecteur.
4. Aucune lueur avant le plan 9 ; pas d'anneaux dans le halo ni dans les ombres du soir.
5. Le retournement à 0°, 89°, 91° et 180° : jamais de « ? » à l'envers ; « I » net à la fin.
6. Les noms : « Ton pari : Hugo. », « C'était Inès. », rond « I ». Aucun « Paul ».
7. L'étiquette « Exemple inventé » présente et à la même place sur tous les plans où l'on voit le texte ou ses cartes.
8. Contrastes recomptés par script (la charte les a calculés à la main). Couleurs du MP4 : lin (242, 238, 232), soir (28, 22, 18), à 3 près.
9. Aucune paire de couleurs en drapeau, aucun rouge, vert ou bleu, y compris dans les artefacts de compression.
10. Temps de lecture mesurés sur la vidéo ; la dernière image tient 1,5 s avec le logo, la promesse et « Bientôt sur iPhone. ».
11. Lecture correcte du fichier sans piste audio dans les messageries. De mémoire, certains lecteurs gèrent mal ce cas ; une piste muette règle le problème.

## CE QUI EST CORRECT (ne pas retoucher)

- Le fil sur un seul texte, de la réponse à la révélation.
- La promesse après la démonstration, mot pour mot.
- Le jeu et les proches avant le mot « Assemblée ».
- Le pari faux comme moment fort (« Ça alors ! »).
- Les cartes face cachée et le mélange pour dire l'anonymat.
- Pas de portrait, pas d'auteur ni de député.
- La palette, les polices du dépôt, le téléphone dessiné sans détail réaliste, l'anneau de toucher, la liste « à éviter », toute la partie 7 de la charte (rendu en MP4).
- Les trois questions à poser à la famille.

## Décisions antérieures touchées

Aucune.

## Limites et doutes

- Je n'ai vu aucune image. Les tailles, les coupes de ligne et les hauteurs d'écran sont des estimations.
- Les zones couvertes par les lecteurs des messageries restent des hypothèses.
- Le paradoxe « on me demande mon avis, mais le jeu ne demande pas ce que je pense » ne se tranchera qu'avec la famille.
