<!-- Rapport de Cohérence (vidéo, version 2), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Relecture de la vidéo, version 2 (Cohérence)

## 1. Réponse

**Verdict : compatible avec réserves (OK avec corrections).** Rien de bloquant à l'image. Aucune ligne rouge franchie, aucune décision du porteur modifiée, D-070 tenu. Les corrections portent sur la fiche et sur ce qui sera dit au porteur à la livraison. Deux comptent vraiment (1 et 2) : la fiche ne dit pas deux écarts avec ce que le porteur a demandé.

### Corrections, de la plus grave à la plus légère

**1. Le « petit dessin grec » demandé par le porteur n'est pas fait, et la fiche ne le dit pas comme tel.**
- Livrable, introduction : « Il a aussi proposé de dire, dans une des versions, ce que veut dire le mot Elenchos. » Les mots « avec un petit dessin grec, au début ou à la fin » ont disparu.
- Livrable, 3.10 : « Aucun dessin en plus du mot : ni colonnade… ».
- Sources : `video-nom-grec-da.md`, partie 1 (« Le dessin : le mot ἔλεγχος lui-même… sans autre image », et un dessin figuratif demande un graphiste, donc un coût soumis au porteur, D-063) ; `video-decoupage-2.md`, partie 8 (début déconseillé).
- Correction, introduction : « Il a aussi proposé de dire, dans une des versions, ce que veut dire le mot Elenchos, avec un petit dessin grec, au début ou à la fin. »
- Correction, 3.10, à ajouter : « Le porteur proposait un petit dessin grec. La version B n'en a pas : le mot écrit en grec en tient lieu (Direction artistique). Un dessin figuratif demanderait un graphiste, donc une dépense à lui soumettre. Le début est écarté par UX et par la Direction artistique : la première image sert de vignette dans la messagerie. »
- À la livraison, une ligne en clair : « Vous aviez proposé un petit dessin grec. Nous avons mis le mot écrit en grec, sans dessin, et à la fin. »

**2. La vidéo est plus longue que la version 1, alors que le porteur demandait d'aller plus vite : la fiche ne le dit pas.**
- Livrable : « en 70,5 secondes », « Des gestes plus courts ». Nulle part « 67,5 s en version 1 ».
- Source : `video-decoupage-2.md`, partie 5 (67,50 contre 70,50 ; le passage ajouté prend 9,93 s) et partie 7, ligne 5 au porteur.
- Correction, partie 2, à ajouter : « La vidéo dure 3 s de plus que la version 1 (70,5 s contre 67,5 s). Chaque plan repris est plus court ou égal, sauf le plan 6 (+0,8 s) ; le passage sur les valeurs ajoute 9,9 s. »

**3. « Un nocturne de Chopin dans un enregistrement libre » n'a aucune source dans les fichiers cités, et contredit le rapport que la fiche cite.**
- Livrable, introduction, et partie 6 (« les règles de montage dans le rapport de la Direction artistique (partie 1) »).
- Source : `video-musique-tensions-da.md`, partie 1 : un morceau de Pixabay, et « Un air connu, ou sa copie » écarté (1.2). Le mot « Chopin » n'apparaît dans aucun autre fichier de `docs/`.
- Correction : citer le rapport ou l'échange qui porte ce choix et dire qu'il s'écarte de la règle 1.2 de la Direction artistique ; sinon écrire seulement « La musique est traitée à part ; cette version n'en a pas. »

**4. Partie 2 : « l'écran du portrait de la 1.0 n'est pas montré » laisse croire que la 1.0 en a un.**
- Sources : D-075 point 1 (le portrait vient par mise à jour) ; D-077 point 9, ratifié par D-083 (seule l'esquisse du bilan d'entrée existe). La partie 6 le dit bien : contradiction interne.
- Correction : « La 1.0 n'a pas d'écran du portrait (il arrive avec une mise à jour). Ses seuls curseurs sont les trois de l'esquisse du bilan d'entrée, qui ne sont pas montrés. »

**5. Partie 6 : dire que T01 est joué comme un texte du jour.**
- Fait : `jeu/textes/exemple.json`, T01, `"role": "entree"`. Règle 15 de `produit.md` (D-052) : les textes d'entrée « n'ont pas de phrase du jour ».
- Relevé par Game design (1.2, point 5) et par UX (limite 7) ; absent de la fiche.
- Correction, à ajouter : « Dans le lot d'exemple, T01 est un texte d'entrée, et la 1.0 ne donne pas de phrase du jour aux textes d'entrée. La vidéo le joue comme un texte du jour : la phrase est celle qu'aurait un texte du jour. »

**6. Partie 5 : la liste des réglages propres à la vidéo est incomplète.**
- Manquent, alors qu'ils changent des écrans de la 1.0 : « Suivant » à 60 % ; le retournement en 633 ms (la fiche 1, arbitrage 8, disait 450 ms dans la 1.0) et le masque sous 8 px ; l'entrée en deux temps de « C'était Inès. » puis « Ça alors ! » ; le calque de lampe ajouté à la révélation (`scenario.js`, ligne 251).
- Source : la Direction artistique le demande (`video-musique-tensions-da.md`, parties 2 et 3) ; le Vérificateur aussi (correction 3).
- Correction : ajouter ces quatre points à la première phrase de la partie 5.

**7. Arbitrage 7 : deux inexactitudes sur « Ta phrase du jour ».**
- Livrable : « reste à 14 px (28 px), sous la phrase ».
- Image `A/image-019.00.png` : l'étiquette est au-dessus de la phrase. Et elle ne « reste » pas : la 1.0 la met à 11,8 px (UX, partie 4).
- L'arbitrage n'est pas dit : UX donne 23,7 px, 28 au plus ; la Direction artistique demandait 32 px. De même pour la phrase : 52 px (UX) contre 44 px (Direction artistique).
- Correction : « La phrase du jour à 26 px dans la page (52 px, UX), et non 22 px (44 px, Direction artistique)… « Ta phrase du jour », au-dessus de la phrase, passe de 11,8 à 14 px (28 px, le plafond d'UX), et non 16 px (Direction artistique). »

**8. Arbitrage 9 (version B) : une des deux objections de la Direction artistique est passée sous silence.**
- Livrable : « la Direction artistique déconseillait d'en mettre cinq, ce qui n'est pas le cas ».
- Source : `video-nom-grec-da.md`, partie 4 : « L'image finale aurait cinq éléments, et la promesse ne serait plus sous le logo. » La seconde moitié reste vraie.
- Correction, à ajouter : « Son autre objection tient : en version B, la promesse n'est plus sous le logo ; elle n'est dite qu'au plan 12. »

**9. Arbitrage 5 : attribuer les 45 %.** « et non à 45 % (proposition du Vérificateur, correction 3) ».

**10. Arbitrage 1 : « Chaque geste commence à l'image où UX le fait commencer » est faux à la lettre.**
- Les sorties de légende finissent à l'image d'UX et commencent 50 ms plus tard (légende 4 : 17,20 chez UX, 17,25 dans `scenario.js`). Le téléphone du plan 6 entre à 33,20 (dit en 3.3).
- Correction : « Chaque entrée commence à l'image d'UX ; chaque sortie finit à l'image d'UX, sauf le décalage du point 3. »

**11. Arbitrage 2 : la raison donnée n'est pas celle d'UX.** UX écrit : « La 1.0 passe directement de « Valider » à l'écran 2.5. Plier la réponse avant aurait ajouté une étape que la 1.0 n'a pas. » La citer, ou dire que l'autre raison est de l'orchestrateur.

**12. Commentaires du code, sans effet à l'image.**
- `scenario.js`, ligne 5 : renvoie à `video-fabrication.md` ; c'est `video-fabrication-2.md`.
- `ecrans-video.ts`, ligne 1 : renvoie à `video-scenario.md`, dont la ligne 97 est fausse d'après Game design.

### Vos cinq questions

**La phrase du jour, les curseurs, le portrait, la révélation, le mot grec : exacts.**
- Phrase du jour : calculée par `phraseDuJour` puis `typographier`, forme R1 de la règle 18. À l'image : « Aujourd'hui, tu as fait passer l'innovation avant la précaution. », sur deux lignes.
- Écran « En attendant 18h » : sans « Déjà joué aujourd'hui », conforme à E10. « Révélation dans 5 h 30 » avec 12:30, conforme à E1.
- Curseurs : « Précaution · Innovation », « Sécurité · Liberté », « Décision locale · Décision nationale ». Sans article, première valeur à gauche, mots de `jeu/public/textes/commun.js` (règle 16, D-053 point 3). Zones mesurées : x 288–920 et 179–901, soit 16,8 % à 100 % et 2,5 % à 97,5 %.
- Rien de net, aucun chiffre, aucun nombre de tensions, pas de Tradition · Changement (D-081 point 5), aucun proche lié à une valeur (§9).
- Révélation : « Ton pari : Hugo. », « C'était Inès. », « Ça alors ! ». La carte porte la raison d'Inès, jamais celle de « Toi » (règle 8).
- Chronologie : l'écran verrouillé dit « jeudi », l'horloge de la capture est un mercredi. Cohérent.

**La question que Game design me pose : le temps 2 est-il trop proche d'une promesse ? Non, je le laisse.**
- « ton portrait se dessine » : mots de la barre (D-026, D-038). La carte d'accord le dit au présent (D-077 point 9).
- Trois curseurs flous : le nombre et l'état que montre la 1.0 à l'entrée.
- Condition : la ligne 4 d'UX part au porteur (« Les trois curseurs sont dessinés pour la vidéo. Dans l'application, l'écran du portrait arrive avec une mise à jour. »).

**D-070 : tenu.** Seul T01 est montré. `ecrans-video.ts` ne lit que `textes/exemple.json`. Aucun sujet, titre, montant ni député réel. Rien ne lie une tension à un jour.

**Mes corrections de la version 1.**
- 2 : reprise (partie 6, premier point).
- 3 : reprise (fin de la partie 5).
- 4 : reprise, et étendue à l'écran des raisons.
- 5 : reprise (« plans 3, 4, 4b temps 1, puis 6 à 9 »).
- 6, hors vidéo : semble faite. `docs/identite/logo/LISEZMOI.md` ne porte plus « à valider par le porteur » ; « proposé » ne reste que sur l'icône « jour » et l'aperçu du lien, ce que dit D-050. Fichier lu par recherche, pas en entier.

**Arbitrages UX / Direction artistique.** 3, 4, 6, 8 et 10 sont exacts et attribués. 1, 2, 5, 7 et 9 sont à retoucher (corrections 7 à 11).

**Vocabulaire et textes à l'écran.**
- Les légendes sont mot pour mot celles du découpage. « cercle », « révélation », « curseur », « valeurs » : conformes. « raison » : laissé, comme en version 1.
- Version B : « ἔλεγχος » est le caractère de `compte.js`, ligne 35. Pas de guillemets autour, une seule paire dans le logo (D-050). « Mettre à l'épreuve / ce qu'on croit savoir. » est un fragment mot pour mot de D-049. UX me demandait de confirmer que le sens est gardé : oui. « questionner pour » tombe, la méthode disparaît, le sens reste.
- La promesse (D-002) reste entière au plan 12 dans les deux versions.

### Hors sources
- Hypothèses raisonnables : « Jour après jour », « Un jeu avec ton cercle. », « Tes proches répondent aussi. ».
- Invention possible : le nocturne de Chopin (correction 3).

## 2. Décisions antérieures touchées

Aucune décision du porteur n'est modifiée.
- Appliquées : D-002, D-012, D-014, D-049, D-050, D-070, D-075 point 1, D-076 point 2, D-077 point 9, D-081 point 5, règles 8, 15 à 18, §9.
- D-049 : le texte du nom n'est validé que pour l'écran du compte. Un fragment dans une vidéo demandée par le porteur ne le modifie pas.
- À signaler hors vidéo : la fiche écrit « la phrase du dimanche n'est pas dans la 1.0 » (constat de Game design dans le code). `produit.md` (§5, « Titres du dimanche ») la liste, et D-075 point 1 ne dit rien d'elle. Aucune entrée du journal ne porte cet écart.

## 3. Limites et doutes

- **Modèle.** D-071 fixe la relecture sur le modèle de relecture ; cette passe a tourné sur le modèle de relecture. À l'orchestrateur de dire si elle compte.
- **Sources lues en partie.** `decisions.md` : D-047 à D-051 et D-070 à D-083 en entier, le reste par recherche. `produit.md` : règles 10 à 18 et §5 par recherche. `projet.md` et `vision.md` non rouverts. `rendre.ts` non ouvert.
- **Images.** Vues : les deux planches, `A/` à 9,00 ; 15,60 ; 19,00 ; 25,50 ; 46,00, et `B/image-073.60.png`. Non ouvertes : les 21 autres images de `A/`, les trois autres de `B/`, `retournement.png`. Je n'ai rien vu bouger.
- **La lampe de la révélation.** Le code ajoute un calque `lampe-video`. Je n'ai pas vérifié si la 1.0 a sa propre lueur (correction 6).
- **Corrections du Vérificateur.** Sa correction 2 (contrastes, couleurs mesurées dans le MP4, lisibilité après messagerie) ne se retrouve pas dans la fiche 2. À lui d'en juger.
- **À tester avec la famille.**
  - « Révélation dans 5 h 30 », juste après la réponse : comprend-on que cette réponse sera révélée le soir même ? La vidéo dit ensuite « Le lendemain ».
  - Cherche-t-on le portrait dans l'application après avoir vu les curseurs ?
  - Version B : le mot grec fait-il « cours de philo » ? (Non testé, D-049.)

Fichiers relus :
- `/home/user/elenchos/docs/etape-6/video-fabrication-2.md`
- `/home/user/elenchos/docs/etape-6/video-fabrication.md` (parties 3 à 6)
- `/home/user/elenchos/jeu/outils/video/scenario.js`
- `/home/user/elenchos/jeu/outils/video/ecrans-video.ts`
- `/home/user/elenchos/docs/etape-6/rapports/video-decoupage-2.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-musique-tensions-da.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-nom-grec-da.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-tensions-game-design.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-coherence-2.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-verification-2.md`
- `/home/user/elenchos/docs/decisions.md`, `/home/user/elenchos/docs/produit.md`
- `/home/user/elenchos/jeu/textes/exemple.json`, `/home/user/elenchos/jeu/public/textes/commun.js`, `/home/user/elenchos/jeu/public/textes/compte.js`
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v2/controles-A.txt`
